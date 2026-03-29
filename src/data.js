export const FLOW = [
  {
    step: 1,
    question: "Hi! I'm your ET AI Concierge 👋 I'll help you discover everything ET has to offer — tailored just for you. Let's start: what best describes your current financial focus?",
    quick: ["Growing my wealth", "Protecting what I have", "Learning to invest", "Saving for a goal"],
    profile_key: "type",
    map: {
      "Growing my wealth": "Wealth builder",
      "Protecting what I have": "Conservative saver",
      "Learning to invest": "Beginner investor",
      "Saving for a goal": "Goal-oriented saver"
    }
  },
  {
    step: 2,
    question: "Got it! How long have you been tracking markets or investing?",
    quick: ["Just starting out", "1–3 years", "3–7 years", "7+ years"],
    profile_key: "exp",
    map: {
      "Just starting out": "Beginner",
      "1–3 years": "Intermediate",
      "3–7 years": "Experienced",
      "7+ years": "Seasoned"
    }
  },
  {
    step: 3,
    question: "What's your primary financial goal right now?",
    quick: ["Build an emergency fund", "Invest in equity/MFs", "Retirement planning", "Tax saving"],
    profile_key: "goal",
    map: {
      "Build an emergency fund": "Emergency fund",
      "Invest in equity/MFs": "Equity growth",
      "Retirement planning": "Retirement",
      "Tax saving": "Tax efficiency"
    }
  },
  {
    step: 4,
    question: "Last one — if your portfolio dropped 15% in a month, what would you do?",
    quick: ["Panic and exit", "Stay put and watch", "Buy more on dip", "Doesn't bother me"],
    profile_key: "risk",
    map: {
      "Panic and exit": "Low",
      "Stay put and watch": "Medium",
      "Buy more on dip": "High",
      "Doesn't bother me": "Very high"
    }
  }
]

export const REC_DB = {
  "Wealth builder": [
    { name: "ET Prime", reason: "Expert market insights & deep dives", icon: "📊", score: "95%", color: "#E8F0FE", tc: "#1A56A0", url: "https://economictimes.indiatimes.com/prime" },
    { name: "ET Markets Pro", reason: "Real-time data & portfolio analytics", icon: "📈", score: "90%", color: "#EAF3DE", tc: "#3B6D11", url: "https://markets.economictimes.com" },
    { name: "Wealth Masterclass", reason: "Learn from top fund managers live", icon: "🎓", score: "82%", color: "#FAEEDA", tc: "#854F0B", url: "https://economictimes.indiatimes.com/events" }
  ],
  "Conservative saver": [
    { name: "ET Insurance Hub", reason: "Compare & buy term and health cover", icon: "🛡️", score: "93%", color: "#EAF3DE", tc: "#3B6D11", url: "https://economictimes.indiatimes.com/wealth/insure" },
    { name: "Fixed Deposit Guide", reason: "Best FD rates with safety ratings", icon: "🏦", score: "88%", color: "#E8F0FE", tc: "#1A56A0", url: "https://economictimes.indiatimes.com/wealth/save" },
    { name: "ET Prime", reason: "Stay informed with curated news", icon: "📊", score: "75%", color: "#FAEEDA", tc: "#854F0B", url: "https://economictimes.indiatimes.com/prime" }
  ],
  "Beginner investor": [
    { name: "ET Money School", reason: "Free courses: MF, stocks, tax basics", icon: "🎓", score: "97%", color: "#EEEDFE", tc: "#534AB7", url: "https://www.etmoney.com" },
    { name: "SIP Calculator", reason: "Plan your first SIP in 2 minutes", icon: "🧮", score: "91%", color: "#EAF3DE", tc: "#3B6D11", url: "https://economictimes.indiatimes.com/wealth/calculators" },
    { name: "ET Markets", reason: "Markets explained in plain English", icon: "📈", score: "84%", color: "#E8F0FE", tc: "#1A56A0", url: "https://markets.economictimes.com" }
  ],
  "Goal-oriented saver": [
    { name: "Goal Planner", reason: "Map your timeline to the right instruments", icon: "🎯", score: "94%", color: "#FAEEDA", tc: "#854F0B", url: "https://economictimes.indiatimes.com/wealth" },
    { name: "ET Loans Hub", reason: "Compare home/car/personal loan offers", icon: "🏠", score: "87%", color: "#E8F0FE", tc: "#1A56A0", url: "https://economictimes.indiatimes.com/wealth/borrow" },
    { name: "Tax Saver Hub", reason: "Maximize 80C & NPS deductions", icon: "💰", score: "80%", color: "#EAF3DE", tc: "#3B6D11", url: "https://economictimes.indiatimes.com/wealth/tax" }
  ]
}