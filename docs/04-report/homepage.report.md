---
template: report
version: 1.1
feature: homepage
---

# homepage Completion Report

> **Status**: Complete (Infrastructure uses mock data — bkend.ai swap intentionally deferred)
>
> **Project**: bkit - Starter
> **Version**: 0.1
> **Author**: dongjo.cheong@gmail.com
> **Completion Date**: 2026-07-28
> **PDCA Cycle**: #1

---

## Executive Summary

### 1.1 Project Overview

| Item | Content |
|------|---------|
| Feature | homepage |
| Start Date | 2026-07-28 |
| End Date | 2026-07-28 |
| Duration | 1 세션 (Plan → Design → Do → Check → Act) |

### 1.2 Results Summary

```
┌─────────────────────────────────────────────┐
│  Completion Rate: 97% (Match Rate)           │
├─────────────────────────────────────────────┤
│  ✅ Complete:      5 / 5 Functional Req.     │
│  ⏳ Deferred:      bkend.ai 실연동 (1 항목)     │
│  ❌ Cancelled:     0                          │
└─────────────────────────────────────────────┘
```

### 1.3 Value Delivered

| Perspective | Content |
|-------------|---------|
| **Problem** | 콘텐츠를 보여주고 문의/구독 리드를 수집할 홈페이지가 없었음 |
| **Solution** | 글 목록+상세 구조의 블로그형 홈페이지 + 문의/구독 폼(mock 저장소 연동)을 Clean Architecture 4계층으로 구현 |
| **Function/UX Effect** | 홈→글목록→글상세 탐색, 구독/문의 폼 제출 모두 브라우저 실측 및 Playwright 자동화 테스트(18/18) 통과. 404 처리, 중복 구독 방지, 유효성 검증까지 확인됨 |
| **Core Value** | Match Rate 97%로 설계 의도를 충실히 구현한 경량 풀스택 홈페이지. bkend.ai 실연동만 남은 상태 |

---

## 1.4 Success Criteria Final Status

| # | Criteria | Status | Evidence |
|---|---------|:------:|----------|
| SC-1 | 홈/글 목록/글 상세 페이지 정상 동작 | ✅ Met | Playwright `homepage-actions.spec.ts`, `homepage-e2e.spec.ts` 전체 통과 |
| SC-2 | 문의/구독 폼 제출 시 데이터 저장 확인 | ✅ Met | `homepage-api.spec.ts` L1 6/6, UI 폼 제출 테스트 통과 (mock 저장소 기준) |
| SC-3 | 반응형 레이아웃 확인 | ⚠️ Partial | Tailwind 반응형 클래스 적용, 다양한 실기기 시각 QA는 미실시 |
| SC-4 | 코드 리뷰 완료 | ✅ Met | gap-detector 에이전트 리뷰 완료, Important 3건 전부 조치 |

**Success Rate**: 3/4 완전 충족, 1/4 부분 충족 (75~87.5%)

## 1.5 Decision Record Summary

| Source | Decision | Followed? | Outcome |
|--------|----------|:---------:|---------|
| [Plan] | Dynamic 레벨 (Next.js + bkend.ai) | ⚠️ | Next.js는 그대로, bkend.ai는 사용자 승인 하에 이번 사이클에서 mock으로 대체 — 교체 지점(`src/lib/bkend.ts`, `*Store.ts` 3개)만 남음 |
| [Design] | Option B: Clean Architecture 4계층 | ✅ | 최초 구현 시 Route→Store 직접 호출 위반 2건 발견, Act 단계에서 Application 유스케이스로 재배선하여 해소 |
| [Design] | react-hook-form + zod 폼 검증 | ✅ | 계획대로 구현, `noValidate`로 브라우저 네이티브 검증과 충돌 방지까지 처리 |

---

## 2. Related Documents

| Phase | Document | Status |
|-------|----------|--------|
| Plan | [homepage.plan.md](../01-plan/features/homepage.plan.md) | ✅ Finalized |
| Design | [homepage.design.md](../02-design/features/homepage.design.md) | ✅ Finalized |
| Check | [homepage.analysis.md](../03-analysis/homepage.analysis.md) | ✅ Complete (v0.2, Match Rate 97%) |
| Act | Current document | ✅ Complete |

---

## 3. Completed Items

### 3.1 Functional Requirements

| ID | Requirement | Status | Notes |
|----|-------------|--------|-------|
| FR-01 | 홈 페이지 최신 글 미리보기 | ✅ Complete | Hero + 최신 글 3개 |
| FR-02 | 글 목록 페이지 | ✅ Complete | 전체 글 리스트, empty state 포함 |
| FR-03 | 글 상세 페이지 | ✅ Complete | 404 not-found 화면 포함 |
| FR-04 | 문의 폼 저장 | ✅ Complete | mock 저장소, 실제 bkend.ai는 추후 교체 |
| FR-05 | 구독 폼 저장 + 중복 방지 | ✅ Complete | 이메일 unique 검사, 409 반환 |

### 3.2 Non-Functional Requirements

| Item | Target | Achieved | Status |
|------|--------|----------|--------|
| Test Coverage (E2E) | 시나리오 커버 | L1 6개, L2 7개, L3 5개 = 18개 전부 통과 | ✅ |
| Security (Rate Limiting) | 폼 스팸 방지 | IP 기준 분당 30회 제한 (§7) | ✅ |
| Lint/Build | 0 errors | 0 errors, 0 warnings | ✅ |
| Architecture Compliance | 계층 위반 0건 | 위반 0건 (Act 단계에서 2건 해소) | ✅ |

### 3.3 Deliverables

| Deliverable | Location | Status |
|-------------|----------|--------|
| Pages | `src/app/{page.tsx, posts/, posts/[slug]/}` | ✅ |
| API Routes | `src/app/api/{posts,posts/[slug],subscribers,inquiries}/route.ts` | ✅ |
| Features (Clean Architecture) | `src/features/{posts,subscribe,inquiry,home}/` | ✅ |
| Shared lib | `src/lib/{bkend,errors,formatDate,rateLimit}.ts` | ✅ |
| Tests | `tests/e2e/homepage-{api,actions,e2e}.spec.ts` (18 tests) | ✅ |
| Docs | `docs/{01-plan,02-design,03-analysis,04-report}/` | ✅ |

---

## 4. Incomplete Items

### 4.1 Carried Over to Next Cycle

| Item | Reason | Priority | Estimated Effort |
|------|--------|----------|------------------|
| bkend.ai 실제 연동 | bkend.ai 프로젝트 계정 미보유 (사용자 승인된 의도적 보류) | High | 계정 준비 후 0.5일 (인터페이스 이미 고정됨) |
| 실기기 반응형 시각 QA | 이번 사이클 범위에서 제외 | Medium | 0.5일 |

### 4.2 Cancelled/On Hold Items

| Item | Reason | Alternative |
|------|--------|-------------|
| - | - | - |

---

## 5. Quality Metrics

### 5.1 Final Analysis Results

| Metric | Target | Final | Change |
|--------|--------|-------|--------|
| Design Match Rate | 90% | 97% | +8%p (89%→97%, 이터레이션 1회) |
| Architecture Compliance | - | 100% (위반 0건) | +9%p (91%→100%) |
| Automated Test Count | - | 18개 (L1 6, L2 7, L3 5) | 0 → 18 |
| Lint/Build Errors | 0 | 0 | ✅ |
| Security Issues | 0 Critical | 0 Critical, 0 Warning (rate limiting 추가 후) | ✅ |

### 5.2 Resolved Issues

| Issue | Resolution | Result |
|-------|------------|--------|
| Route가 Infrastructure(Store) 직접 호출 (계층 위반) | Application 유스케이스(`subscriptionUseCase.ts`, `inquiryUseCase.ts`) 신설 후 재배선 | ✅ Resolved |
| Rate Limiting 부재 | `src/lib/rateLimit.ts` (IP 기준 분당 30회) 추가 | ✅ Resolved |
| 자동화 테스트 부재 | Playwright 18개 테스트 작성 및 전체 통과 | ✅ Resolved |
| formatDate 중복 | `src/lib/formatDate.ts`로 추출 | ✅ Resolved |
| 목록 API에 본문 노출 | `content` 필드 제외하도록 응답 형태 수정 | ✅ Resolved |
| JSON 파싱 실패 시 에러 포맷 이탈 | try/catch로 표준 에러 envelope 유지 | ✅ Resolved |

---

## 6. Lessons Learned & Retrospective

### 6.1 What Went Well (Keep)

- Plan/Design 문서를 먼저 확정하고 구현했더니, 구현 중 큰 방향성 변경 없이 한 번에 진행됨
- gap-detector 에이전트를 통한 독립적인 갭 분석이 직접 구현한 사람이 놓치기 쉬운 계층 위반(Route→Store 직접 호출)을 정확히 짚어냄
- Playwright 테스트를 사후에 붙였지만, 작성 과정에서 브라우저 네이티브 `type="email"` 검증이 zod 에러 메시지를 가리는 실제 버그를 하나 더 발견함(`noValidate` 누락)

### 6.2 What Needs Improvement (Problem)

- Rate Limiting을 처음엔 너무 낮은 임계값(분당 5회)으로 설계해, 자동화 테스트 스위트 자체가 스팸으로 오탐되는 문제가 있었음 — 임계값 설계 시 "정상적인 자동화/테스트 트래픽"도 고려 필요
- Do 단계에서 Application/Infrastructure 계층 분리를 처음부터 엄격히 지키지 못하고, Check 단계에서야 발견됨 — 구현 중간에 계층 규칙을 셀프체크하는 습관 필요
- bkend.ai 계정 준비 여부를 Plan 단계에서 먼저 확인했다면 Do 단계에서 스코프 재조정(mock vs 실연동) 논의가 더 빨랐을 것

### 6.3 What to Try Next (Try)

- 다음 기능부터는 Do 단계 진행 중 계층 규칙 위반 여부를 파일 생성 직후 바로 셀프체크
- Rate Limiting 등 운영성 요구사항은 Design 단계에서 구체적인 수치(임계값)까지 정의해 Do에서 그대로 반영
- bkend.ai 계정 연동은 별도의 작은 PDCA 사이클(`/pdca plan bkend-integration`)로 분리해 진행

---

## 7. Process Improvement Suggestions

### 7.1 PDCA Process

| Phase | Current | Improvement Suggestion |
|-------|---------|------------------------|
| Design | Rate Limiting을 "체크박스"로만 명시 | 구체적 임계값(요청수/시간창)까지 Design 문서에 명시 |
| Do | 계층 규칙 준수를 사후 Check에서 발견 | Do 진행 중 파일 생성 직후 import 방향 자가 점검 |
| Check | 사람이 직접 구현한 뒤 사람이 검증 시 편향 위험 | gap-detector 같은 독립 에이전트 리뷰를 표준 절차로 유지 |

### 7.2 Tools/Environment

| Area | Improvement Suggestion | Expected Benefit |
|------|------------------------|------------------|
| Testing | Playwright를 Do 단계부터 병행 작성(사후 아님) | 버그(native email validation) 조기 발견 |
| bkend.ai | 계정 연동을 별도 후속 사이클로 스케줄링 | 이번 사이클 범위 명확화, 지연 방지 |

---

## 8. Next Steps

### 8.1 Immediate

- [ ] bkend.ai 프로젝트 계정 생성 및 MCP 연동
- [ ] `subscriberStore.ts` / `inquiryStore.ts` / `postApi.ts`의 mock 로직을 bkend.ai 호출로 교체
- [ ] 실기기 반응형 시각 QA

### 8.2 Next PDCA Cycle

| Item | Priority | Expected Start |
|------|----------|----------------|
| bkend.ai 실제 연동 (`bkend-integration` feature) | High | 계정 준비 후 즉시 |
| 글 카테고리/태그 분류 (Out of Scope였던 항목) | Medium | 필요 시 |

---

## 9. Changelog

### v1.0.0 (2026-07-28)

**Added:**
- 홈/글 목록/글 상세 페이지 (Next.js App Router)
- 구독/문의 폼 (react-hook-form + zod) + API Routes
- Clean Architecture 4계층 구조 (`features/{posts,subscribe,inquiry,home}`)
- Playwright 자동화 테스트 18개 (L1 API 6, L2 UI 7, L3 E2E 5)
- Rate Limiting, 표준 에러 envelope, `.env.example`

**Changed:**
- API Route가 Application 유스케이스를 경유하도록 재배선 (계층 위반 해소)
- `GET /api/posts` 응답에서 `content` 필드 제외

**Fixed:**
- 브라우저 네이티브 email 검증이 zod 에러 메시지를 가리던 문제 (`noValidate` 추가)
- JSON 파싱 실패 시 표준 에러 포맷을 벗어나던 문제

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-07-28 | Completion report created | dongjo.cheong@gmail.com |
