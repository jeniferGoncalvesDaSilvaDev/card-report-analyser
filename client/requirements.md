## Packages
recharts | For visualizing debit vs credit distribution
framer-motion | For smooth entry animations and transitions
lucide-react | For beautiful iconography (already in base, but emphasizing usage)
clsx | For conditional class names (usually in base, good to be sure)
tailwind-merge | For merging tailwind classes (usually in base)

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["'Inter'", "sans-serif"],
  display: ["'Outfit'", "sans-serif"],
  mono: ["'JetBrains Mono'", "monospace"],
}

API Integration:
- Uploads use POST /api/reports/analyze with FormData
- History uses GET /api/reports
- No auth required for this MVP based on schema
