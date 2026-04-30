import { VerdictType, AnalysisResult, Source } from '../types';

export const analyzeClaim = async (text: string): Promise<Omit<AnalysisResult, 'id' | 'timestamp' | 'query'>> => {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server error: ${response.status}`);
    }

    const data = await response.json();
    const fullText = data.fullText || "No analysis generated.";
    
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

