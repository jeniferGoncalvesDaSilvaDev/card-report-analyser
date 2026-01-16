import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileImage, Loader2, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isAnalyzing: boolean;
}

export function UploadZone({ onFileSelect, isAnalyzing }: UploadZoneProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    disabled: isAnalyzing
  });

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={cn(
          "relative group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300 min-h-[300px] flex flex-col items-center justify-center bg-slate-50/50",
          isDragActive ? "border-primary bg-primary/5" : "border-slate-200 hover:border-primary/50 hover:bg-slate-50",
          isAnalyzing ? "pointer-events-none opacity-80" : "",
          preview ? "border-solid border-slate-200 p-0" : "p-12"
        )}
      >
        <input {...getInputProps()} />

        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full h-full min-h-[400px]"
            >
              <img 
                src={preview} 
                alt="Preview" 
                className="absolute inset-0 w-full h-full object-contain bg-slate-900/5 p-4"
              />
              
              {!isAnalyzing && (
                <Button
                  size="icon"
                  variant="destructive"
                  className="absolute top-4 right-4 shadow-lg"
                  onClick={clearFile}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}

              {isAnalyzing && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                    <Loader2 className="h-12 w-12 text-primary animate-spin relative z-10" />
                  </div>
                  <h3 className="mt-6 text-xl font-display font-bold text-slate-900">Analyzing Report</h3>
                  <p className="text-slate-500 mt-2 font-medium">Extracting transaction data...</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <UploadCloud className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Upload Report Image
              </h3>
              <p className="text-slate-500 max-w-xs mx-auto text-sm mb-6 leading-relaxed">
                Drag and drop your credit card machine report, or click to browse files.
              </p>
              
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" className="gap-2 bg-white">
                  <FileImage className="h-4 w-4" />
                  Select File
                </Button>
                <div className="h-px w-8 bg-slate-300" />
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">OR</span>
                <div className="h-px w-8 bg-slate-300" />
                <Button variant="outline" className="gap-2 bg-white">
                  <Camera className="h-4 w-4" />
                  Use Camera
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
