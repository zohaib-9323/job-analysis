import { NextRequest, NextResponse } from "next/server";
import { parseResume } from "../../../lib/parseResume";
import { callOpenRouter } from "../../../lib/openrouter";
import { AnalysisResult } from "../../../types/analysis";

export const runtime = "nodejs";

// This route runs in the default Node server runtime (needed for pdf-parse and mammoth)
export async function POST(req: NextRequest) {
  console.log("Analysis request received");
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Expected multipart/form-data" }, { status: 400 });
    }

    const formData = await req.formData();
    const resumeFile = formData.get("resume") as File | null;
    const jobDescription = formData.get("jobDescription") as string | null;

    if (!resumeFile) {
      return NextResponse.json({ error: "Resume file is required" }, { status: 400 });
    }
    if (!jobDescription) {
      return NextResponse.json({ error: "Job description is required" }, { status: 400 });
    }

    // Convert uploaded File to Buffer (Node runtime)
    const arrayBuffer = await resumeFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const resumeText = await parseResume(buffer, (resumeFile as File).name);

    const aiResponse = await callOpenRouter(resumeText, jobDescription as string);

    // Extract content returned by the model
    const content = aiResponse?.choices?.[0]?.message?.content ?? aiResponse?.output ?? "";

    // Try to locate a JSON object inside the returned content (models sometimes wrap JSON in markdown)
    const jsonMatch = String(content).match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "AI did not return JSON", raw: content }, { status: 500 });
    }

    let parsed: any;
    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch (e) {
      return NextResponse.json({ error: "Failed to parse JSON from AI response", raw: jsonMatch[0] }, { status: 500 });
    }

    const result: AnalysisResult = parsed.result;

    return NextResponse.json({ result });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || String(e) }, { status: 500 });
  }
}
