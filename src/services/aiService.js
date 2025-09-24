import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '', // You'll need to set this
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateAISuggestion = async (section, content) => {
  try {
    // If no API key, return mock suggestions
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
      return getMockSuggestion(section, content)
    }

    const prompts = {
      problem: "Analyze this problem statement and suggest improvements to make it more compelling and specific. Focus on market size, pain points, and urgency:",
      solution: "Review this solution description and suggest how to make it clearer, more unique, and better positioned against competitors:",
      market: "Evaluate this market analysis and recommend ways to strengthen it with better data, segmentation, and go-to-market strategy:",
      team: "Assess this team description and suggest improvements to highlight relevant experience, credibility, and unique strengths:",
      financials: "Review these financial projections and recommend improvements for clarity, realism, and investor appeal:",
      ask: "Analyze this funding ask and suggest how to make it more specific, justified, and compelling:"
    }

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a startup pitch expert helping founders improve their pitch decks. Provide specific, actionable suggestions."
        },
        {
          role: "user",
          content: `${prompts[section]}\n\nCurrent content: "${content}"`
        }
      ],
      max_tokens: 200,
      temperature: 0.7
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('AI suggestion error:', error)
    return getMockSuggestion(section, content)
  }
}

const getMockSuggestion = (section, content) => {
  const suggestions = {
    problem: "Consider adding specific statistics about the market size and quantifying the pain points your target customers face. Include urgency indicators that show why this problem needs to be solved now.",
    solution: "Strengthen your solution by clearly articulating your unique value proposition and competitive advantages. Consider adding technical details or proprietary elements that differentiate you.",
    market: "Enhance your market analysis with Total Addressable Market (TAM) data, specific customer segments, and a clear go-to-market strategy. Include market growth trends and validation data.",
    team: "Highlight relevant industry experience, previous startup successes, and domain expertise. Consider adding key advisors or board members who bring credibility to your venture.",
    financials: "Improve your financial projections by including key metrics, unit economics, and realistic growth assumptions. Show clear milestones and how funding will accelerate growth.",
    ask: "Make your ask more specific by stating the exact amount needed, detailed use of funds breakdown, and expected timeline for deployment. Include what milestones you'll achieve with this funding."
  }

  return suggestions[section] || "Consider expanding this section with more specific details and supporting data to strengthen your pitch."
}