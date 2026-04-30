import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_API_KEY,
});

const MODEL_ID = 'meta/llama-3.3-70b-instruct';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Missing text parameter' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: MODEL_ID,
      messages: [
        {
          role: "system",
          content: `You are Veritas, an expert AI fact-checker and journalist. Your goal is to analyze claims, articles, or statements for factual accuracy based on your extensive knowledge base.
        
        Structure your response strictly as follows:
        1.  First line: "VERDICT: [TRUE | FALSE | MISLEADING | UNVERIFIED | MIXED]" (Choose strictly one).
        2.  Second section: "## Summary" followed by a concise 2-3 sentence executive summary.
        3.  Third section: "## Analysis" followed by a detailed fact-check explaining *why* the claim is true, false, or misleading.
        
        Maintain a neutral, objective, and professional tone.`
        },
        {
          role: "user",
          content: text
        }
      ],
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 1024,
    });

    const fullText = response.choices[0]?.message?.content || "No analysis generated.";
    
    res.status(200).json({ fullText });
  } catch (error) {
    console.error("NVIDIA NIM Analysis Failed:", error);
    res.status(500).json({ error: error.message || "Failed to analyze the claim." });
  }
}
