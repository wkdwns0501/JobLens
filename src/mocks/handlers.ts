import { http, HttpResponse, delay } from "msw";
import type { JobAnalyzeRequest, JobReportResponse } from "../types/jobReport";
import { JOB_PRESETS } from "./presets";

/**
 * 목표:
 * 1) 공고 내용(jobText)에 따라 결과 패턴이 달라지게 만들기
 * 2) Spring / React / DevOps 등 키워드 기반 변형
 * 3) 랜덤이 아니라 "의미 있는 다양화" (결정적, 재현 가능)
 */

function nowIso(): string {
  return new Date().toISOString();
}

function normalizeText(s: string) {
  return (s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
}

/**
 * 간단한 결정적 해시(보안용 아님).
 * 같은 텍스트 => 같은 seed.
 * (출처 없음: 일반적인 mock seed 패턴)
 */
function hashToSeed(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// function clamp(n: number, min: number, max: number) {
//   return Math.max(min, Math.min(max, n));
// }

function seededInt(seed: number, min: number, max: number) {
  // min~max inclusive
  const range = max - min + 1;
  return min + (seed % range);
}

function seededPick<T>(seed: number, arr: T[]) {
  if (!arr.length) throw new Error("seededPick: empty array");
  return arr[seed % arr.length];
}

function seededShuffle<T>(seed: number, arr: T[]) {
  const a = [...arr];
  let s = seed >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    // LCG
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type LensTag =
  | "SPRING"
  | "REACT"
  | "DEVOPS"
  | "DATA"
  | "SECURITY"
  | "MOBILE"
  | "GENERAL";

const KEYWORDS: Record<LensTag, string[]> = {
  SPRING: ["spring", "spring boot", "jpa", "hibernate", "mybatis", "tomcat", "gradle", "maven", "mvc"],
  REACT: ["react", "next", "vite", "typescript", "redux", "zustand", "tanstack", "react query", "storybook"],
  DEVOPS: ["docker", "kubernetes", "k8s", "aws", "gcp", "terraform", "ci/cd", "github actions", "jenkins", "nginx"],
  DATA: ["sql", "mysql", "postgres", "redis", "kafka", "spark", "etl", "warehouse", "bigquery"],
  SECURITY: ["oauth", "oidc", "jwt", "sso", "csrf", "xss", "waf", "iam", "secrets"],
  MOBILE: ["android", "ios", "kotlin", "swift", "react native", "flutter"],
  GENERAL: [],
};

const ROLE_HINTS = [
  { role: "Backend", keys: ["backend", "server", "api", "msa", "spring", "jpa", "mysql", "redis"] },
  { role: "Frontend", keys: ["frontend", "react", "typescript", "ui", "ux", "storybook"] },
  { role: "DevOps", keys: ["devops", "sre", "docker", "kubernetes", "ci/cd", "terraform", "aws"] },
  { role: "Data", keys: ["data", "etl", "kafka", "spark", "warehouse", "bigquery"] },
] as const;

function detectTags(jobText: string): LensTag[] {
  const t = normalizeText(jobText);
  const found: LensTag[] = [];

  (Object.keys(KEYWORDS) as LensTag[]).forEach((tag) => {
    if (tag === "GENERAL") return;
    if (KEYWORDS[tag].some((k) => t.includes(k))) found.push(tag);
  });

  return found.length ? found : ["GENERAL"];
}

function detectRoleHint(jobText: string) {
  const t = normalizeText(jobText);

  const scored = ROLE_HINTS.map((r) => ({
    role: r.role,
    score: r.keys.reduce((acc, k) => acc + (t.includes(k) ? 1 : 0), 0),
  })).sort((a, b) => b.score - a.score);

  return scored[0].score > 0 ? scored[0].role : "General";
}

function extractMatchedKeywords(jobText: string, tags: LensTag[]) {
  const t = normalizeText(jobText);
  const pool = Array.from(new Set(tags.flatMap((tag) => KEYWORDS[tag] || [])));
  return pool.filter((k) => t.includes(k));
}

function buildReport(body: JobAnalyzeRequest): JobReportResponse {
  const textRaw = (body.jobText ?? "").trim();
  const text = normalizeText(textRaw);
  const seed = hashToSeed(text);

  const tags = detectTags(textRaw);
  const role = detectRoleHint(textRaw);

  const matched = extractMatchedKeywords(textRaw, tags);
  const matchedLine =
  matched.length > 0
    ? `공고에서 감지된 키워드: ${matched.slice(0, 6).join(", ")}`
    : "공고에서 명확한 기술 키워드가 많지 않아 일반 패턴으로 분석했습니다.";

  // “의미 있는” must/plus 구성: 태그별 핵심 스킬을 기반으로
  const baseMustByRole: Record<string, string[]> = {
    Backend: ["REST API", "RDBMS", "트랜잭션", "테스트/예외 처리"],
    Frontend: ["TypeScript", "상태관리", "컴포넌트 설계", "성능/UX"],
    DevOps: ["CI/CD", "컨테이너", "운영/모니터링", "클라우드/IaC"],
    Data: ["SQL", "ETL/파이프라인", "데이터 모델링", "지표/리포트"],
    General: ["문제 해결", "협업", "문서화", "기본 CS"],
  };

  const tagMustPool: Record<LensTag, string[]> = {
    SPRING: ["Java", "Spring", "Spring Boot", "MVC"],
    REACT: ["React", "TypeScript", "Vite"],
    DEVOPS: ["Docker", "AWS", "CI/CD"],
    DATA: ["SQL", "MySQL", "Redis"],
    SECURITY: ["JWT", "OAuth2", "보안 기본기"],
    MOBILE: ["Kotlin/Swift", "모바일 네트워크/성능"],
    GENERAL: [],
  };

  const tagPlusPool: Record<LensTag, string[]> = {
    SPRING: ["JPA", "MyBatis", "Spring Security"],
    REACT: ["TanStack Query", "Storybook", "Zustand/Redux"],
    DEVOPS: ["Kubernetes", "Terraform", "Nginx"],
    DATA: ["Kafka", "PostgreSQL", "데이터웨어하우스"],
    SECURITY: ["SSO/OIDC", "IAM", "WAF/보안 헤더"],
    MOBILE: ["Flutter", "React Native", "앱 배포/스토어"],
    GENERAL: ["Docker", "AWS", "테스트 자동화"],
  };

  const mustPool = [
    ...baseMustByRole[role],
    ...tags.flatMap((t) => tagMustPool[t] || []),
  ];
  const plusPool = tags.flatMap((t) => tagPlusPool[t] || []);

  const must = Array.from(new Set(seededShuffle(seed, mustPool))).slice(0, 4);
  const plus = Array.from(new Set(seededShuffle(seed + 7, plusPool))).slice(0, 4);

  // headline/summaryBullets 템플릿
  const headlineTemplatesByRole: Record<string, string[]> = {
    Backend: [
      "백엔드 API 개발과 운영 안정성(예외/트랜잭션/성능)을 강조하는 포지션입니다.",
      "서버 사이드에서 도메인 설계와 API 품질(검증/에러 포맷)을 요구하는 포지션입니다.",
      "RDB 중심의 데이터 처리와 운영 이슈 대응 역량이 중요한 포지션입니다.",
    ],
    Frontend: [
      "React 기반 UI/상태 흐름과 사용자 경험(성능/접근성)을 중시하는 포지션입니다.",
      "컴포넌트 설계와 타입 안정성(TypeScript)을 중심으로 프론트 품질을 요구합니다.",
      "데이터 페칭/캐싱과 UI 완성도를 함께 보는 포지션입니다.",
    ],
    DevOps: [
      "배포 자동화와 운영 관측(로그/모니터링)까지 책임지는 DevOps 성격의 포지션입니다.",
      "컨테이너 기반 배포와 인프라 표준화(IaC/CI)를 중시하는 포지션입니다.",
      "운영 안정성과 비용/성능 최적화를 함께 보는 포지션입니다.",
    ],
    Data: [
      "데이터 파이프라인/지표 설계와 리포트 품질을 중시하는 포지션입니다.",
      "SQL 기반 분석/적재(ETL)와 데이터 모델링 역량을 요구합니다.",
      "데이터 신뢰도와 재현 가능성을 강조하는 포지션입니다.",
    ],
    General: [
      "요구사항을 정리하고 기능을 끝까지 완성하는 실행력 중심의 포지션입니다.",
      "협업과 문서화, 그리고 기본기 기반의 구현 역량을 폭넓게 보는 포지션입니다.",
      "특정 스택 고정이라기보다 문제 해결 흐름을 보는 포지션입니다.",
    ],
  };

  const summaryBulletsPoolByTag: Record<LensTag, string[]> = {
    SPRING: [
      "Spring 기반 API 개발/운영 경험을 요구",
      "검증/예외응답/트랜잭션 경계 설계가 중요",
      "JPA/MyBatis 등 영속성 계층 선택 근거를 볼 수 있음",
    ],
    REACT: [
      "React 기반 컴포넌트 설계와 상태 흐름이 중요",
      "TypeScript로 데이터/컴포넌트 경계를 잡는 역량 요구",
      "데이터 페칭/캐싱 전략(예: Query) 경험이 플러스",
    ],
    DEVOPS: [
      "Docker 기반 실행 환경/배포 경험을 요구",
      "CI/CD 파이프라인 구성 및 자동화 경험 우대",
      "운영 관측(로그/모니터링/알림) 포인트를 강조",
    ],
    DATA: [
      "RDB/SQL 기반 데이터 처리 역량이 중요",
      "캐시/메시징(Redis/Kafka) 경험이 있으면 우대",
      "리포트 지표 정의/품질 관리(재현성) 관점을 볼 수 있음",
    ],
    SECURITY: [
      "인증/인가(JWT/OAuth2) 및 보안 기본기 경험 요구",
      "권한 모델(역할/스코프) 설계 경험이 우대",
      "보안 취약점(CSRF/XSS) 대응 관점을 확인",
    ],
    MOBILE: [
      "모바일 환경 제약(네트워크/성능)을 고려한 구현 경험",
      "플랫폼별 UX 차이를 이해하고 대응하는 역량",
      "앱 배포/릴리즈 프로세스 경험이 있으면 우대",
    ],
    GENERAL: [
      "협업을 위한 문서화 및 커뮤니케이션 역량 강조",
      "요구사항을 기능 단위로 쪼개고 완성하는 역량 중요",
      "테스트/품질 관점이 있으면 신뢰도가 상승",
    ],
  };

  // 태그 기반 bullet 구성 + 역할 기반 1줄 추가
  const bulletsBase = tags.flatMap((t) => summaryBulletsPoolByTag[t] || []);
  const roleExtraBulletByRole: Record<string, string[]> = {
    Backend: ["페이징/검색/권한 등 실서비스 기능 구현 경험을 선호"],
    Frontend: ["상호작용/접근성/성능 같은 UX 품질을 함께 봄"],
    DevOps: ["장애 대응/롤백/재배포 같은 운영 시나리오 이해가 중요"],
    Data: ["지표의 정의와 산식(근거)을 명확히 설명할 수 있어야 함"],
    General: ["기술보다 문제 해결 과정(가설-검증-개선)을 중요하게 봄"],
  };

  const summaryBullets = seededShuffle(seed + 13, [
    ...bulletsBase,
    ...roleExtraBulletByRole[role],
    matchedLine,
  ]).slice(0, 3);

  // resumeStrategy: 태그/역할에 따라 강조 포인트가 달라짐
  const emphasisPoolByRole: Record<string, string[]> = {
    Backend: [
      "트랜잭션/예외 처리 경험을 구체 사례로 제시",
      "API 에러 응답 포맷과 검증(Validation) 설계 경험 강조",
      "쿼리/인덱스/캐시로 성능을 개선한 경험이 있으면 추가",
    ],
    Frontend: [
      "데이터 흐름(조회/캐싱/로딩/에러)을 일관되게 설계한 경험 강조",
      "컴포넌트 책임 분리와 재사용 구조를 설명",
      "성능/접근성 개선 사례가 있으면 강하게 어필",
    ],
    DevOps: [
      "Docker/CI 파이프라인으로 재현 가능한 배포 경험 강조",
      "모니터링/로깅/알림으로 장애를 빠르게 파악한 사례 제시",
      "환경변수/시크릿/권한 관리 등 운영 안전장치 경험 강조",
    ],
    Data: [
      "지표 정의(근거)와 데이터 품질 관리(정합성/재현성) 경험 강조",
      "ETL/파이프라인에서 병목을 개선한 사례 제시",
      "쿼리 최적화/파티셔닝/캐싱 경험이 있으면 우대",
    ],
    General: [
      "요구사항 → 설계 → 구현 → 검증까지 끝낸 사례를 강조",
      "협업 방식(문서/이슈/PR)을 결과와 함께 보여주기",
      "테스트/품질 기준을 스스로 정의한 경험이 있으면 추가",
    ],
  };

  const emphasisTagExtras: Record<LensTag, string[]> = {
    SPRING: ["Controller/Service/Repository 레이어 분리와 의존성 방향을 명확히 설명"],
    REACT: ["상태관리 선택 이유와 컴포넌트 구조(폴더링) 근거를 제시"],
    DEVOPS: ["로컬-스테이징-프로덕션 환경 분리 및 설정 관리 경험 강조"],
    DATA: ["데이터 저장/조회 스키마 설계 근거(정규화/인덱스) 제시"],
    SECURITY: ["인증/인가 흐름 다이어그램과 보안 체크리스트 기반 개선 사례 제시"],
    MOBILE: ["네트워크 실패/오프라인 등 모바일 엣지케이스 대응 경험 강조"],
    GENERAL: [],
  };

  const emphasis = seededShuffle(seed + 19, [
    ...emphasisPoolByRole[role],
    ...tags.flatMap((t) => emphasisTagExtras[t] || []),
  ]).slice(0, 3);

  const oneLinerTemplatesByRole: Record<string, string[]> = {
    Backend: [
      "Spring 기반 API를 설계·구현하며 검증/예외응답/트랜잭션까지 포함한 운영 경험이 있습니다.",
      "도메인 중심으로 API를 설계하고, 안정적인 에러 처리와 테스트로 품질을 확보해왔습니다.",
    ],
    Frontend: [
      "React + TypeScript로 데이터 흐름과 UI 품질을 함께 설계하며, 사용자 경험을 개선해왔습니다.",
      "컴포넌트 책임 분리와 상태관리 전략으로 유지보수 가능한 프론트를 구현해왔습니다.",
    ],
    DevOps: [
      "Docker/CI 기반으로 배포를 자동화하고, 로그/모니터링으로 운영 안정성을 높여왔습니다.",
      "재현 가능한 환경과 배포 파이프라인을 구축해 운영 리스크를 줄이는 데 강점이 있습니다.",
    ],
    Data: [
      "SQL 기반으로 데이터 모델링과 지표 정의를 수행하며, 재현 가능한 리포트를 만들어왔습니다.",
      "ETL 파이프라인 품질과 성능을 개선해 신뢰도 높은 데이터 제공에 기여해왔습니다.",
    ],
    General: [
      "요구사항을 구조화해 기능을 끝까지 완성하고, 문서/테스트로 신뢰도를 높여왔습니다.",
      "문제의 원인을 빠르게 좁히고, 검증 가능한 방식으로 개선하는 데 강점이 있습니다.",
    ],
  };

  const oneLiners = [seededPick(seed + 23, oneLinerTemplatesByRole[role])];

  // 인터뷰 질문: 태그/역할에 따라 카테고리 선택
  const interviewPool = [
    // Backend/Spring
    { type: "TECH" as const, q: "트랜잭션이 필요한 이유와 격리 수준을 설명해보세요." },
    { type: "TECH" as const, q: "REST API 에러 응답 포맷을 어떻게 설계했나요?" },
    { type: "TECH" as const, q: "JPA를 쓸 때 N+1 문제를 어떻게 진단하고 해결하나요?" },

    // Frontend/React
    { type: "TECH" as const, q: "서버 상태와 UI 상태를 분리해서 관리하는 이유는 무엇인가요?" },
    { type: "TECH" as const, q: "React 렌더링 최적화(메모이제이션/리렌더) 사례를 말해보세요." },
    { type: "TECH" as const, q: "TypeScript로 API 응답 타입을 안전하게 다루는 방법은?" },

    // DevOps
    { type: "TECH" as const, q: "CI/CD 파이프라인에서 실패를 줄이기 위한 전략은?" },
    { type: "TECH" as const, q: "Docker 이미지 최적화(레이어/캐시) 경험이 있나요?" },
    { type: "TECH" as const, q: "모니터링/로깅에서 핵심 지표를 무엇으로 잡나요?" },

    // Data
    { type: "TECH" as const, q: "지표 정의(산식)와 데이터 품질을 어떻게 보장하나요?" },
    { type: "TECH" as const, q: "대용량 SQL 성능을 개선한 경험이 있나요?" },
    { type: "TECH" as const, q: "ETL 파이프라인에서 장애/재처리 전략은?" },

    // Common project
    { type: "PROJECT" as const, q: "구현한 기능 중 가장 어려웠던 이슈와 해결 과정을 말해보세요." },
    { type: "PROJECT" as const, q: "요구사항이 바뀌었을 때 설계/구현을 어떻게 조정했나요?" },
  ];

  // 역할/태그 기반으로 “관련 질문”이 더 많이 섞이게
  const affinity = (q: string) => {
    const t = normalizeText(textRaw);
    const qq = q.toLowerCase();

    let score = 0;
    if (role === "Backend" && (qq.includes("jpa") || qq.includes("rest") || qq.includes("트랜잭션"))) score += 3;
    if (role === "Frontend" && (qq.includes("react") || qq.includes("typescript") || qq.includes("렌더"))) score += 3;
    if (role === "DevOps" && (qq.includes("ci") || qq.includes("docker") || qq.includes("모니터링"))) score += 3;
    if (role === "Data" && (qq.includes("지표") || qq.includes("sql") || qq.includes("etl"))) score += 3;

    // 공고 텍스트에 관련 키워드가 있으면 가산
    if (t.includes("jpa") && qq.includes("jpa")) score += 2;
    if (t.includes("docker") && qq.includes("docker")) score += 2;
    if (t.includes("react") && qq.includes("react")) score += 2;
    if (t.includes("sql") && qq.includes("sql")) score += 2;

    return score;
  };

  const interviewQuestions = seededShuffle(
    seed + 31,
    [...interviewPool].sort((a, b) => affinity(b.q) - affinity(a.q))
  ).slice(0, 3);

  // confidenceNote도 태그에 따라 다르게
  const confidenceTemplates = [
    "본 리포트는 입력 텍스트 기반의 추천안입니다.",
    "본 결과는 공고 텍스트의 키워드/패턴에 따른 모의 분석 결과입니다.",
    "실제 합격 전략은 기업/팀의 평가 기준에 따라 달라질 수 있습니다.",
  ];
  const confidenceNote = seededPick(seed + 41, confidenceTemplates);

  // reportId는 deterministic하게 (History/Compare 안정)
  const reportId = `rpt_${seed.toString(16)}`;

  // createdAt: “실서비스 느낌” 위해 현재 시간 유지
  const createdAt = nowIso();

  const headline = seededPick(seed + 3, headlineTemplatesByRole[role]);

  return {
    reportId,
    createdAt,
    headline,
    summaryBullets,
    skills: {
      must,
      plus,
    },
    resumeStrategy: {
      emphasis,
      oneLiners,
    },
    interviewQuestions,
    confidenceNote,
  };
}

export const handlers = [
  http.post("/api/analyze-job", async ({ request }) => {
    const body = (await request.json()) as JobAnalyzeRequest;

    // 네트워크 지연도 seed 기반으로 "의미 있게" (항상 같진 않지만 텍스트마다 결정적)
    const text = (body.jobText ?? "").trim();
    if (text.length < 50) {
      return HttpResponse.json(
        { message: "공고 내용이 너무 짧습니다. 50자 이상 입력해주세요." },
        { status: 400 }
      );
    }

    const seed = hashToSeed(normalizeText(text));
    await delay(seededInt(seed, 650, 1200)); // 650~1200ms 결정적 지연

    // 서버 에러 흉내도 Math.random 제거: 특정 패턴/seed에서만 발생하도록
    // 예: 텍스트에 "timeout" 포함 또는 seed가 특정 조건일 때 500
    // const t = normalizeText(text);
    // const shouldFail =
    //   t.includes("timeout") ||
    //   t.includes("rate limit") ||
    //   t.includes("서버 장애") ||
    //   seed % 23 === 0; // 약 ~4.3% 정도 결정적으로 발생

    // if (shouldFail) {
    //   return HttpResponse.json(
    //     { message: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
    //     { status: 500 }
    //   );
    // }

    const res: JobReportResponse = buildReport(body);
    return HttpResponse.json(res, { status: 200 });
  }),

  http.get("/api/job-presets", async () => {
    await delay(250); 
    console.log("[MSW] GET /api/job-presets");
    const list = JOB_PRESETS.map((p) => ({
      id: p.id,
      title: p.title,
      company: p.company,
      tag: p.tag,
      seniority: p.seniority,
    }));  
    return HttpResponse.json({ items: list }, { status: 200 });
  }),
  
  http.get("/api/job-presets/:id", async ({ params }) => {
    await delay(250);
    const id = String(params.id);
    const preset = JOB_PRESETS.find((p) => p.id === id);
    if (!preset) {
      return HttpResponse.json({ message: "preset not found" }, { status: 404 });
    }
    return HttpResponse.json(preset, { status: 200 });
  }),
];
