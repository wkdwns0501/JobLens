export type JobPreset = {
  id: string;
  title: string;
  company: string;
  tag: "SPRING" | "REACT" | "DEVOPS" | "DATA" | "SECURITY" | "GENERAL";
  seniority: "JUNIOR" | "MID" | "SENIOR";
  jobText: string;
};

export const JOB_PRESETS: JobPreset[] = [
  {
    id: "p_spring_backend_junior",
    title: "Java/Spring 백엔드(신입) - API & 게시판/검색",
    company: "핀테크 스타트업 A",
    tag: "SPRING",
    seniority: "JUNIOR",
    jobText: `
[주요업무]
- Java / Spring Boot 기반 REST API 개발
- 게시판(페이징/검색/정렬), 회원가입/로그인, 권한(Role) 설계
- MySQL 기반 데이터 모델링 및 쿼리 작성
- 예외처리 및 에러 응답 포맷 표준화

[자격요건]
- Spring Boot, JPA(또는 MyBatis) 중 1개 이상 경험
- 트랜잭션, Validation, REST 설계 이해

[우대]
- Docker, AWS(EC2/RDS), Redis, Spring Security, JWT
- 테스트(JUnit) 경험
`.trim(),
  },
  {
    id: "p_spring_backend_senior_msa",
    title: "Spring 백엔드(시니어) - MSA/성능/운영",
    company: "커머스 기업 B",
    tag: "SPRING",
    seniority: "SENIOR",
    jobText: `
[주요업무]
- Spring Boot 기반 MSA 서비스 개발/운영
- 트랜잭션 설계, 성능 개선(인덱스/캐시/쿼리 튜닝)
- 장애 대응 및 운영 지표(로그/메트릭) 기반 개선
- Redis 캐시, 메시징(Kafka) 연동

[자격요건]
- 대규모 트래픽 서비스 운영 경험
- JPA/Hibernate 최적화(N+1, batch, fetch join 등) 이해

[우대]
- Kubernetes, CI/CD(GitHub Actions), Observability(Prometheus/Grafana)
`.trim(),
  },
  {
    id: "p_react_frontend_mid",
    title: "React 프론트(중급) - TypeScript/데이터 캐싱",
    company: "SaaS 기업 C",
    tag: "REACT",
    seniority: "MID",
    jobText: `
[주요업무]
- React + TypeScript 기반 UI 개발
- TanStack Query(React Query)로 서버 상태 관리 및 캐싱
- Storybook 기반 컴포넌트 문서화
- 접근성(A11y) 및 성능 최적화

[자격요건]
- React/Vite/TypeScript 실무 경험
- 상태관리(Redux/Zustand) 이해

[우대]
- E2E 테스트(Playwright/Cypress)
- 디자인 시스템 경험
`.trim(),
  },
  {
    id: "p_devops_sre_mid",
    title: "DevOps/SRE(중급) - Docker/K8s/CI",
    company: "플랫폼 기업 D",
    tag: "DEVOPS",
    seniority: "MID",
    jobText: `
[주요업무]
- Docker 기반 배포 환경 표준화
- Kubernetes 운영 및 배포 자동화
- CI/CD 파이프라인 구축(GitHub Actions/Jenkins)
- 모니터링/로깅/알림 체계 구축

[자격요건]
- Docker, CI 경험
- Linux/네트워크 기초

[우대]
- Terraform(IaC), AWS/GCP, Nginx
- 장애 대응/온콜 경험
`.trim(),
  },
  {
    id: "p_data_analytics_mid",
    title: "데이터 분석/엔지니어(중급) - SQL/ETL/지표",
    company: "데이터 기업 E",
    tag: "DATA",
    seniority: "MID",
    jobText: `
[주요업무]
- SQL 기반 데이터 추출/적재(ETL)
- 지표 정의 및 리포트 대시보드 데이터 모델링
- 데이터 품질(정합성/재현성) 관리

[자격요건]
- SQL 숙련
- 데이터 모델링/지표 산식 정의 경험

[우대]
- Kafka/Spark, Warehouse(BigQuery), 파이프라인 자동화
`.trim(),
  },
  {
    id: "p_security_backend_mid",
    title: "보안 백엔드(중급) - OAuth/JWT/권한모델",
    company: "보안 기업 F",
    tag: "SECURITY",
    seniority: "MID",
    jobText: `
[주요업무]
- OAuth2/OIDC 기반 로그인/SSO 연동
- JWT 발급/검증 및 권한(Role/Scope) 설계
- CSRF/XSS 등 기본 방어 전략 적용
- 시크릿/키 관리 및 보안 점검 자동화

[자격요건]
- 인증/인가 개념 이해
- Spring Security 또는 유사 프레임워크 경험

[우대]
- IAM, WAF, 보안 헤더, 취약점 점검 경험
`.trim(),
  },
  // GENERAL 프리셋도 2~3개 넣어두면 “키워드 없는 공고” 대응이 됨
  {
    id: "p_general_fullstack_junior",
    title: "주니어 풀스택 - 기능 완성/협업",
    company: "에듀테크 G",
    tag: "GENERAL",
    seniority: "JUNIOR",
    jobText: `
[주요업무]
- 서비스 기능 개발(목록/상세/등록/수정/삭제)
- API 연동 및 기본적인 배포 경험
- 문서화 및 협업(이슈/PR)

[자격요건]
- 웹 개발 기초(HTTP/DB) 이해
- 끝까지 완성한 프로젝트 1개 이상
`.trim(),
  },
];
