
import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { createWorker } from "tesseract.js";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import * as math from "mathjs";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // --- Analysis Helpers ---

  async function extractTextFromImage(buffer: Buffer): Promise<string> {
    const worker = await createWorker("por");
    const { data: { text } } = await worker.recognize(buffer);
    await worker.terminate();
    return text;
  }

  function parseTransactionData(text: string) {
    // Regex adapted for JS
    // Matches R$ 1.234,56 or 1234,56
    const valuePattern = /R?\$?\s*(\d{1,3}(?:\.\d{3})*,\d{2})/g;
    const datePattern = /(\d{2}[/-]\d{2}[/-]\d{2,4})/g;

    const values: number[] = [];
    let match;
    while ((match = valuePattern.exec(text)) !== null) {
      // Replace dots (thousands) with nothing, comma with dot
      const valStr = match[1].replace(/\./g, "").replace(",", ".");
      values.push(parseFloat(valStr));
    }

    const dates: string[] = [];
    while ((match = datePattern.exec(text)) !== null) {
      dates.push(match[1]);
    }

    const upperText = text.toUpperCase();
    const debitoCount = (upperText.match(/DÉBITO|DEBITO/g) || []).length;
    const creditoCount = (upperText.match(/CRÉDITO|CREDITO/g) || []).length;

    return {
      values,
      dates,
      debitoCount,
      creditoCount,
      rawText: text,
    };
  }

  function calculateStatistics(values: number[]) {
    if (!values.length) return null;

    const total = math.sum(values);
    const media = math.mean(values);
    const median = math.median(values);
    const std = math.std(values, "uncorrected"); // Population std dev is likely what we want, or sample. standard 'std' is sample.
    const min = math.min(values);
    const max = math.max(values);
    const count = values.length;

    return {
      total,
      media,
      mediana: median,
      desvioPadrao: typeof std === 'number' ? std : 0, // handle single value case where std might be 0 or undefined depending on lib
      minimo: min,
      maximo: max,
      quantidade: count,
      ticketMedio: media,
    };
  }

  function generateInsights(stats: any, data: any) {
    const insights: { type: "insight" | "warning" | "opportunity" | "recommendation"; message: string }[] = [];

    if (!stats) return insights;

    // Ticket medio
    if (stats.ticketMedio < 50) {
      insights.push({
        type: "insight",
        message: "💡 Ticket médio baixo detectado. Considere estratégias de upselling.",
      });
      insights.push({
        type: "opportunity",
        message: "Implemente combo de produtos para aumentar o ticket médio",
      });
    } else if (stats.ticketMedio > 200) {
      insights.push({
        type: "insight",
        message: "✨ Excelente ticket médio! Seus clientes têm alto poder de compra.",
      });
    }

    // Volume
    if (stats.quantidade < 10) {
      insights.push({
        type: "warning",
        message: "⚠️ Volume de transações abaixo do esperado. Intensifique ações de marketing.",
      });
    } else if (stats.quantidade > 50) {
      insights.push({
        type: "insight",
        message: "🚀 Alto volume de transações! Operação saudável.",
      });
    }

    // Variacao (CV)
    const cv = stats.media > 0 ? (stats.desvioPadrao / stats.media) * 100 : 0;
    if (cv > 50) {
      insights.push({
        type: "insight",
        message: "📊 Alta variação nos valores. Diversifique estratégias de precificação.",
      });
    }

    // Tipos de pagamento
    const totalTransacoes = data.debitoCount + data.creditoCount;
    if (totalTransacoes > 0) {
      const percentCredito = (data.creditoCount / totalTransacoes) * 100;
      if (percentCredito > 70) {
        insights.push({
          type: "insight",
          message: "💳 Predominância de crédito. Clientes preferem parcelamento.",
        });
        insights.push({
          type: "opportunity",
          message: "Ofereça condições especiais para parcelamento",
        });
      }
    }

    // Potencial
    if (stats.maximo > stats.media * 3) {
      insights.push({
        type: "opportunity",
        message: "Há potencial para vendas de alto valor. Foque em produtos premium.",
      });
    }

    // Recomendações finais fixas (logica do python)
    if (stats.ticketMedio < 100) {
      insights.push({
        type: "recommendation",
        message: "1. Aumentar Ticket Médio: Crie combos de produtos, ofereça produtos complementares.",
      });
    }
    if (data.creditoCount > data.debitoCount) {
      insights.push({
        type: "recommendation",
        message: "2. Aproveitar Preferência por Crédito: Ofereça parcelamentos atrativos.",
      });
    }
    insights.push({
      type: "recommendation",
      message: "3. Análise de Horários: Identifique horários de pico para otimizar equipe.",
    });
    insights.push({
      type: "recommendation",
      message: "4. Fidelização: Implemente programa de pontos ou cashback.",
    });
    if (stats.quantidade > 30) {
      insights.push({
        type: "recommendation",
        message: "5. Escala de Operação: Volume alto permite negociar melhores taxas.",
      });
    }

    return insights;
  }

  // --- API Routes ---

  app.post(api.reports.upload.path, upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const text = await extractTextFromImage(req.file.buffer);
      const data = parseTransactionData(text);
      const stats = calculateStatistics(data.values);

      if (!stats) {
        return res.status(400).json({ message: "Could not extract numerical data from image" });
      }

      const insights = generateInsights(stats, data);

      const analysis = {
        stats,
        data,
        insights,
      };

      const report = await storage.createReport({
        fileName: req.file.originalname,
        rawText: text,
        analysis,
      });

      res.status(201).json(report);
    } catch (err) {
      console.error("Analysis failed:", err);
      res.status(500).json({ message: "Failed to analyze image" });
    }
  });

  app.get(api.reports.list.path, async (req, res) => {
    const list = await storage.getReports();
    res.json(list);
  });

  app.get(api.reports.get.path, async (req, res) => {
    const report = await storage.getReport(Number(req.params.id));
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.json(report);
  });

  return httpServer;
}
