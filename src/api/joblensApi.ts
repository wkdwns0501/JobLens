import type {
  JobAnalyzeRequest,
  JobReportResponse,
  JobRole,
  JobLevel,
} from "../types/jobReport";

/** presets list 응답용(handlers.ts에서 jobText 제외하고 내려줌) */
export type JobPresetSummary = {
  id: string;
  title: string;
  company: string;
  tag: string;
  seniority: string;
};

type PresetListResponse = {
  items: JobPresetSummary[];
};

/** presets detail 응답용(handlers.ts에서 전체 preset 내려줌) */
export type JobPresetDetail = JobPresetSummary & {
  jobText: string;
};

type ApiErrorBody = {
  message?: unknown;
};

async function readErrorMessage(res: Response): Promise<string> {
  // 서버가 { message }로 내려주는 걸 우선 사용
  try {
    const data: unknown = await res.json();
    if (
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof (data as ApiErrorBody).message === "string"
    ) {
      const msg = (data as ApiErrorBody).message;
      if (typeof msg === "string" && msg.trim()) return msg;
    }
  } catch {
    // ignore
  }
  return `요청 실패 (${res.status})`;
}

/**
 * 분석 API
 * - 너 types/jobReport.ts 기준: role/level/jobText 필수
 */
export async function analyzeJob(input: {
  jobText: string;
  role?: JobRole;
  level?: JobLevel;
}): Promise<JobReportResponse> {
  const payload: JobAnalyzeRequest = {
    role: input.role ?? "BACKEND",
    level: input.level ?? "junior",
    jobText: input.jobText,
  };

  const res = await fetch("/api/analyze-job", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = await readErrorMessage(res);
    throw new Error(msg);
  }

  const data: unknown = await res.json();
  return data as JobReportResponse;
}

export async function getJobPresets(): Promise<JobPresetSummary[]> {
  const res = await fetch("/api/job-presets");
  if (!res.ok) {
    throw new Error(`프리셋 목록 조회 실패 (${res.status})`);
  }

  const data: unknown = await res.json();

  // 최소 방어
  if (
    !data ||
    typeof data !== "object" ||
    !("items" in data) ||
    !Array.isArray((data as PresetListResponse).items)
  ) {
    return [];
  }

  return (data as PresetListResponse).items;
}

export async function getJobPresetById(id: string): Promise<JobPresetDetail> {
  const res = await fetch(`/api/job-presets/${encodeURIComponent(id)}`);
  if (!res.ok) {
    throw new Error(`프리셋 조회 실패 (${res.status})`);
  }
  const data: unknown = await res.json();
  return data as JobPresetDetail;
}
