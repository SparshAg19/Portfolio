export const projects = [
  {
    "name": "ClauseIQ",
    "field": "Applied AI",
    "stack": "React · FastAPI · pypdf · Ollama",
    "text": "A simplified explanation can leave out the most important words in a contract. I wanted readers to be able to check a finding without searching the whole document again.",
    "detail": "The app extracts PDF text, uses a local model to flag clauses and places highlights back on the original pages. Readers can also review the findings in a separate list.",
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
    "name": "Agro AI",
    "field": "Applied AI",
    "stack": "Next.js · Gemini API",
    "text": "A farmer who spots leaf damage has more than one question. What might have caused it, what support is available and where can the crop be sold?",
    "detail": "I led the team and integrated Gemini for leaf-photo analysis. We also brought government schemes and crop prices into the app.",
    "limit": "A photo suggests possible causes. Field conditions and local advice still matter."
  },
  {
    "name": "AI Threat Intelligence Dashboard",
    "field": "Security",
    "stack": "Python · Machine learning · Threat feeds",
    "text": "Different feeds can describe the same incident in different ways.",
    "detail": "The dashboard brings reports from sources including CISA and AlienVault OTX together and groups related alerts by attack pattern.",
    "limit": "A group is a starting point for an analyst. Similar reports may describe distinct events."
  },
  {
    "name": "Password Intelligence Analyzer",
    "field": "Security",
    "stack": "Python · Have I Been Pwned API",
    "text": "A long password with special characters can still be unsafe if it has appeared in a breach.",
    "detail": "The report separates structural checks from known exposure and explains possible next steps, including changing a password or enabling multi-factor authentication.",
    "limit": "Absence from known leaks cannot guarantee a password is safe."
  },
  {
    "name": "AI Resume Screening System",
    "field": "Applied AI",
    "stack": "Python · NLP · scikit-learn",
    "text": "I wanted to compare a résumé with a role description and understand why some documents look similar.",
    "detail": "The system extracts text and uses TF-IDF and cosine similarity to compare vocabulary.",
    "limit": "The score measures text overlap. It cannot judge experience or decide whom to hire."
  },
  {
    "name": "Binance Futures Demo Trading Bot",
    "field": "Backend",
    "stack": "Python · Binance API",
    "text": "I built a Python client to test an order from submission to cancellation in the Binance demo environment.",
    "detail": "The client reads balances and market data, submits market and limit orders and logs failed requests. I added clock synchronization to keep request timestamps valid.",
    "limit": "Demo orders use simulated funds. The tests cover API behavior, not trading performance."
  }
];
