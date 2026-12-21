export const projects = [
  {
    "name": "ClauseIQ",
    "field": "Applied AI",
    "stack": "React · FastAPI · Ollama · Llama 3.2",
    "text": "A simplified explanation can leave out the most important words in a contract. I wanted readers to be able to check a finding without searching the whole document again.",
    "detail": "FastAPI sends each page to Llama 3.2 through Ollama. The React viewer matches the returned wording to the PDF text layer so readers can switch between highlighted passages and a list of findings.",
    "limit": "Highlighting needs selectable text. Image-only scans may need OCR. The explanations are experimental and need human review.",
    "repo": "https://github.com/SparshAg19/ClauseIQ",
    "summary": "Read a plain-language explanation of a contract clause, then check the highlighted words in the original PDF."
  },
  {
    "name": "Network Vulnerability Scanner",
    "field": "Security",
    "stack": "Python · Nmap · NVD API",
    "text": "I wanted a short list of what to investigate on my own network. A long list of service names alone didn’t help me prioritize.",
    "detail": "The command-line tool groups possible vulnerability matches with service information and exports the results as a readable HTML report or structured JSON.",
    "limit": "A version match is a lead. A vendor may have backported a fix without changing the advertised version. Findings need manual confirmation.",
    "repo": "https://github.com/SparshAg19/Network-vulnurability-scanner",
    "summary": "A report for my home network that puts service versions next to potential vulnerabilities, so I know what to check first."
  },
  {
    "name": "Binance Futures Demo Trading Bot",
    "field": "Backend",
    "stack": "Python · python-binance · USDT-M Demo",
    "text": "I built a Python client to test an order from submission to cancellation in the Binance demo environment.",
    "detail": "The client reads balances and market data, submits market and limit orders and logs failed requests. I added clock synchronization to keep request timestamps valid.",
    "limit": "Demo orders use simulated funds. The tests cover API behavior, not trading performance.",
    "repo": "https://github.com/SparshAg19/Binance",
    "summary": "A Python command-line tool for placing and cancelling simulated futures orders, with a log of what happened to each request."
  },
  {
    "name": "Agro AI",
    "field": "Applied AI",
    "stack": "Next.js · Gemini API",
    "text": "A farmer who spots leaf damage has more than one question. What might have caused it, what support is available and where can the crop be sold?",
    "detail": "We brought photo analysis, government schemes and crop prices together. The project is now offline.",
    "limit": "A photo suggests possible causes. Field conditions and local advice still matter.",
    "summary": "Our team built a crop health app that used leaf photos to suggest possible causes of damage. I led the team and integrated Gemini."
  }
];
