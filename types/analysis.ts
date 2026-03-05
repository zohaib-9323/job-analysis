export type AnalysisResult = {
  match_percentage: number;
  summary: string;
  matching_skills: string[];
  missing_skills: string[];
  experience_alignment: string;
  strengths: string[];
  weaknesses: string[];
  improvement_suggestions: string[];
  final_recommendation: string;
};
