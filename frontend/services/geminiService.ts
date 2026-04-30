import OpenAI from "openai";
import { VerdictType, AnalysisResult, Source } from '../types';

// Use window.location.origin to create an absolute URL for the proxy
const openai = new OpenAI({
  baseURL: typeof window !== 'undefined' ? `${window.location.origin}/nvidia-api/v1` : "/nvidia-api/v1",
  apiKey: process.env.NVIDIA_API_KEY,
  dangerouslyAllowBrowser: true
});

const MODEL_ID = 'meta/llama-3.3-70b-instruct';

export const analyzeClaim = async (text: string): Promise<Omit<AnalysisResult, 'id' | 'timestamp' | 'query'>> => {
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
    
    // NIM models don't have built-in web search grounding chunks, so sources are empty
    const sources: Source[] = [];

    // Parse Verdict
    let verdict = VerdictType.UNVERIFIED;
    const verdictMatch = fullText.match(/^VERDICT:\s*(TRUE|FALSE|MISLEADING|UNVERIFIED|MIXED)/i);
    
    if (verdictMatch && verdictMatch[1]) {
      const v = verdictMatch[1].toUpperCase();
      if (v in VerdictType) {
        verdict = v as VerdictType;
      }
    }

    // Extract Summary (Simple split approach based on the requested format)
    const summaryMatch = fullText.match(/## Summary\s+([\s\S]*?)(?=## Analysis|$)/i);
    const summary = summaryMatch ? summaryMatch[1].trim() : "See full analysis below.";

    return {
      verdict,
      summary,
      fullText,
      sources
    };

  } catch (error: any) {
    console.error("NVIDIA NIM Analysis Failed:", error);
    throw new Error(error.message || "Failed to analyze the claim. Please try again.");
  }
};
