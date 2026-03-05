export async function callOpenRouter(resumeText: string, jobDescription: string) {
  const body = {
    model: "arcee-ai/trinity-large-preview:free",
    messages: [
      {
        role: "user",
        content: `Analyze how well this resume matches the job description.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}\n\nReturn the result strictly in JSON format with:\n\n{\n  "result": {\n    "match_percentage": number,\n    "summary": string,\n    "matching_skills": string[],\n    "missing_skills": string[],\n    "experience_alignment": string,\n    "strengths": string[],\n    "weaknesses": string[],\n    "improvement_suggestions": string[],\n    "final_recommendation": string\n  }\n}`
      }
    ],
    reasoning: { enabled: true }
  };

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`OpenRouter API error: ${res.status} ${txt}`);
  }

  const data = await res.json();
  return data;
}
