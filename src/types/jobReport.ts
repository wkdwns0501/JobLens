export type JobRole = "BACKEND" | "FRONTEND" | "DATA" | "ETC";
export type JobLevel = "junior" | "mid" | "senior";

export interface JobAnalyzeRequest {
  role: JobRole;
  level: JobLevel;
  jobText: string;
}

export type InterviewQuestionType = "TECH" | "PROJECT" | "BEHAVIOR";

export interface InterviewQuestion {
  type: InterviewQuestionType;
  q: string;
}

export interface JobReportResponse {
  reportId: string;     // 예: rpt_20260211_0001
  createdAt: string;    // ISO 문자열 (예: 2026-02-11T12:00:00+09:00)

  headline: string;     // 가장 중요한 한 줄 요약
  summaryBullets: string[];

  skills: {
    must: string[];
    plus: string[];
  };

  resumeStrategy: {
    emphasis: string[];
    oneLiners: string[];
  };

  interviewQuestions: InterviewQuestion[];

  confidenceNote?: string; // 옵션: "추천안" 성격 안내 문구
}
