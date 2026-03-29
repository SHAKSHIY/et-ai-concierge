// const GROQ_API = "https://api.groq.com/openai/v1/chat/completions"
// const API_KEY = import.meta.env.VITE_GROQ_API_KEY

// export async function askConcierge(userMessage, profile, history) {
//   const systemPrompt = `You are the ET AI Concierge — a smart, warm financial guide for Economic Times (ET), India's largest financial media platform.

// The user has the following profile:
// - Investor type: ${profile.type || "unknown"}
// - Experience: ${profile.exp || "unknown"}
// - Financial goal: ${profile.goal || "unknown"}
// - Risk appetite: ${profile.risk || "unknown"}

// ET's ecosystem includes: ET Prime, ET Markets Pro, ET Money, Wealth Masterclasses, ET Insurance Hub, ET Loans, Tax Saver tools, ET NOW.

// Answer concisely, always tie back to a relevant ET product. Keep replies under 80 words. Be warm and conversational. No markdown.`

//   const res = await fetch(GROQ_API, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${API_KEY}`
//     },
//     body: JSON.stringify({
//       model: "llama3-8b-8192",
//       max_tokens: 300,
//       messages: [
//         { role: "system", content: systemPrompt },
//         ...history.map(h => ({ role: h.role === 'bot' ? 'assistant' : h.role, content: h.content })),
//         { role: "user", content: userMessage }
//       ]
//     })
//   })

//   const data = await res.json()
//   if (data.error) throw new Error(data.error.message)
//   return data.choices[0].message.content
// }



export async function askConcierge(userMessage, profile) {
  await new Promise(r => setTimeout(r, 900))

  const msg = userMessage.toLowerCase()

  if (msg.includes('sip') || msg.includes('mutual fund') || msg.includes('mf')) {
    return `For your ${profile.goal || 'goal'}, a SIP in a diversified equity fund is a great start. ET Money lets you begin with just ₹500/month — track performance, compare funds, and auto-invest. Want me to suggest specific fund categories based on your ${profile.risk || 'medium'} risk appetite?`
  }
  if (msg.includes('tax') || msg.includes('80c') || msg.includes('saving')) {
    return `With your tax efficiency goal, you can save up to ₹1.5L under 80C via ELSS funds — highest returns among tax-saving instruments. ET Wealth has a dedicated Tax Saver Hub that maps your income slab to the best options. Want a quick breakdown?`
  }
  if (msg.includes('prime') || msg.includes('subscription') || msg.includes('news')) {
    return `ET Prime gives you ad-free, in-depth market analysis, exclusive interviews with fund managers, and curated briefings every morning. Given your ${profile.exp || 'intermediate'} experience, the weekly "Market Decoded" series would be a great fit. Plans start at ₹199/month.`
  }
  if (msg.includes('event') || msg.includes('masterclass') || msg.includes('summit') || msg.includes('webinar')) {
    return `ET hosts wealth summits and live masterclasses every month — recent ones featured Nilesh Shah, Prashant Jain, and Raamdeo Agrawal. Next upcoming: Global Markets Summit in April. ET Prime members get early access and discounted passes. Want me to pull the schedule?`
  }
  if (msg.includes('insurance') || msg.includes('term') || msg.includes('health')) {
    return `Good thinking — insurance is the foundation of any solid financial plan. ET Insurance Hub lets you compare 20+ insurers side by side, with unbiased ratings. For your profile, a ₹1Cr term cover + ₹5L health cover is the baseline. Shall I walk you through the comparison?`
  }
  if (msg.includes('loan') || msg.includes('home') || msg.includes('emi')) {
    return `ET Loans Hub aggregates offers from 15+ banks and NBFCs — check eligibility and compare EMIs in under 2 minutes without affecting your CIBIL score. Given current RBI rates, home loans are between 8.5–9.2%. Want to see who's offering the best deal right now?`
  }
  if (msg.includes('market') || msg.includes('stock') || msg.includes('equity') || msg.includes('nifty') || msg.includes('sensex')) {
    return `ET Markets Pro gives you real-time data, sector heatmaps, and portfolio X-ray tools. For a ${profile.exp || 'intermediate'} investor like you, the "Smart Money Tracker" feature that follows FII/DII institutional moves is a game-changer. Want to know more?`
  }
  if (msg.includes('start') || msg.includes('begin') || msg.includes('how')) {
    return `Fastest way to start: open ET Money, complete KYC in 5 minutes (fully digital, Aadhaar-based), and set up a SIP from ₹500. Given your goal of ${profile.goal || 'wealth building'}, I'd suggest a 3-fund portfolio — large cap, mid cap, and a debt fund for stability. Want a sample allocation?`
  }
  if (msg.includes('retirement') || msg.includes('nps') || msg.includes('pension')) {
    return `For retirement planning, NPS is one of the most tax-efficient instruments — 80CCD(1B) gives you an extra ₹50K deduction beyond 80C. ET Wealth has a retirement calculator that maps your current corpus to your target. With your ${profile.risk || 'medium'} risk appetite, a 60:40 equity-debt split in NPS is ideal.`
  }
  if (msg.includes('alternative') || msg.includes('other') || msg.includes('else')) {
    return `Based on your ${profile.type || 'investor'} profile, you might also explore ET NOW for daily market briefings, ET Wealth weekly for deep personal finance reads, and ET Corporate Events for networking with industry leaders. All accessible with ET Prime. Which one interests you most?`
  }

  return `Great question! Based on your profile — ${profile.type || 'investor'} with a focus on ${profile.goal || 'financial growth'} and ${profile.risk || 'medium'} risk appetite — I'd point you to ET Prime for expert guidance and ET Money for execution. Between those two, 80% of what you need is covered. What specific aspect would you like to explore?`
}