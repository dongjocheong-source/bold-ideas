---
template: plan
version: 1.3
feature: homepage
---

# homepage Planning Document

> **Summary**: 방문자에게 임팩트 있는 첫인상을 주는 모던/대담한 스타일의 블로그형 홈페이지
>
> **Project**: bkit - Starter
> **Version**: 0.1
> **Author**: dongjo.cheong@gmail.com
> **Date**: 2026-07-28
> **Status**: Draft

---

## Executive Summary

| Perspective | Content |
|-------------|---------|
| **Problem** | 방문자에게 콘텐츠(글)를 보여주고, 문의/구독 등 최소한의 리드를 수집할 수 있는 홈페이지가 없다 |
| **Solution** | 글 목록 + 상세페이지 구조의 블로그형 홈페이지를 만들고, 문의/구독 폼 제출 데이터를 bkend.ai(BaaS)에 저장한다 |
| **Function/UX Effect** | 방문자는 홈 → 글 목록 → 글 상세로 자연스럽게 탐색하고, 모던/대담한 비주얼로 강한 인상을 받는다. 문의·구독은 폼 제출 한 번으로 완료된다 |
| **Core Value** | 콘텐츠 발행과 리드 수집을 하나의 사이트에서 해결하는 가벼운 풀스택 홈페이지 |

---

## Context Anchor

| Key | Value |
|-----|-------|
| **WHY** | 콘텐츠를 보여주고 문의/구독 리드를 수집할 홈페이지가 없음 |
| **WHO** | 블로그/콘텐츠를 소비하러 오는 일반 방문자 |
| **RISK** | 폼 데이터 저장(bkend.ai 연동) 실패 시 리드 유실 |
| **SUCCESS** | 글 목록/상세 탐색 정상 동작 + 문의·구독 폼 제출 시 데이터가 정상 저장됨 |
| **SCOPE** | Phase 1: 홈/글 목록/글 상세 UI, Phase 2: 문의·구독 폼 + bkend.ai 연동 |

---

## 1. Overview

### 1.1 Purpose

방문자에게 콘텐츠(글)를 보여주고, 문의/구독 폼을 통해 최소한의 리드 데이터를 수집하는 모던하고 대담한 스타일의 홈페이지를 만든다.

### 1.2 Background

정적 소개 페이지만으로는 콘텐츠 발행과 방문자와의 연결(문의, 구독)을 동시에 처리할 수 없어, 블로그형 콘텐츠 구조와 간단한 데이터 저장 기능을 함께 갖춘 홈페이지가 필요하다.

### 1.3 Related Documents

- PRD: 없음 (PM 단계 생략)
- References: -

---

## 2. Scope

### 2.1 In Scope

- [ ] 홈(랜딩) 페이지 — 히어로 섹션 + 최신 글 미리보기
- [ ] 글 목록 페이지 — 전체 글 리스트
- [ ] 글 상세 페이지 — 개별 글 콘텐츠 렌더링
- [ ] 문의 폼 (이름/이메일/메시지 제출 → 저장)
- [ ] 구독 폼 (이메일 제출 → 저장)
- [ ] 모던/대담한 톤의 반응형 디자인

### 2.2 Out of Scope

- 관리자용 글 작성/편집 CMS 화면 (초기 버전은 데이터 시딩 또는 수동 등록으로 대체)
- 카테고리/태그 분류 및 필터링
- 댓글 기능
- 검색 기능

---

## 3. Requirements

### 3.1 Functional Requirements

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-01 | 홈 페이지에서 최신 글 미리보기를 노출한다 | High | Pending |
| FR-02 | 글 목록 페이지에서 전체 글을 리스트로 보여준다 | High | Pending |
| FR-03 | 글 상세 페이지에서 선택한 글의 전체 내용을 보여준다 | High | Pending |
| FR-04 | 문의 폼 제출 시 이름/이메일/메시지를 bkend.ai에 저장한다 | High | Pending |
| FR-05 | 구독 폼 제출 시 이메일을 bkend.ai에 저장하고 중복 제출을 방지한다 | Medium | Pending |

### 3.2 Non-Functional Requirements

| Category | Criteria | Measurement Method |
|----------|----------|-------------------|
| Performance | 페이지 로드 후 주요 콘텐츠 표시 < 2s | Lighthouse |
| Security | 폼 입력값 검증 및 XSS/Injection 방지 | 코드 리뷰 + security-architect 점검 |
| Accessibility | 기본 시맨틱 마크업 및 대비율 준수 | 수동 점검 |

---

## 4. Success Criteria

### 4.1 Definition of Done

- [ ] 홈/글 목록/글 상세 페이지 정상 동작
- [ ] 문의/구독 폼 제출 시 bkend.ai에 데이터 저장 확인
- [ ] 반응형 레이아웃 확인 (모바일/데스크톱)
- [ ] 코드 리뷰 완료

### 4.2 Quality Criteria

- [ ] 폼 유효성 검증 100% 동작
- [ ] Zero lint errors
- [ ] Build succeeds

---

## 5. Risks and Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| bkend.ai 연동 지연/실패 | High | Medium | Design 단계에서 데이터 모델·API 계약을 먼저 확정하고 폼은 프론트엔드 검증부터 우선 구현 |
| 구독 이메일 중복 제출 | Medium | Medium | 이메일 유니크 제약 + 클라이언트 중복 체크 |
| 콘텐츠(글) 데이터 부재로 인한 빈 화면 | Low | High | 초기 시드 데이터 2~3건을 함께 준비 |

---

## 6. Impact Analysis

### 6.1 Changed Resources

| Resource | Type | Change Description |
|----------|------|--------------------|
| Post (글) | DB Model | 신규 생성 — 제목/본문/발행일 등 |
| Inquiry (문의) | DB Model | 신규 생성 — 이름/이메일/메시지 |
| Subscriber (구독) | DB Model | 신규 생성 — 이메일 (유니크) |

### 6.2 Current Consumers

신규 프로젝트로 기존 소비자 없음 — 해당 없음.

### 6.3 Verification

- [ ] N/A (신규 리소스, 기존 소비자 없음)

---

## 7. Architecture Considerations

### 7.1 Project Level Selection

| Level | Characteristics | Recommended For | Selected |
|-------|-----------------|-----------------|:--------:|
| **Starter** | Simple structure | Static sites, portfolios, landing pages | ☐ |
| **Dynamic** | Feature-based modules, BaaS integration (bkend.ai) | Web apps with backend, SaaS MVPs | ☑ |
| **Enterprise** | Strict layer separation, DI, microservices | High-traffic systems | ☐ |

### 7.2 Key Architectural Decisions

| Decision | Options | Selected | Rationale |
|----------|---------|----------|-----------|
| Framework | Next.js / React / Vue | Next.js (App Router) | SSR/정적 생성으로 블로그 콘텐츠에 적합, bkit Dynamic 표준 |
| State Management | Context / Zustand / Redux | Context + 서버 컴포넌트 위주 | 폼 상태 정도만 필요해 과도한 상태관리 불필요 |
| API Client | fetch / axios / react-query | fetch + bkend.ai SDK | bkend.ai 표준 연동 방식 |
| Form Handling | react-hook-form / native | react-hook-form | 문의/구독 폼 검증 처리 용이 |
| Styling | Tailwind / CSS Modules | Tailwind CSS | 모던/대담한 톤 커스터마이징과 반응형 처리에 용이 |
| Testing | Jest / Vitest / Playwright | Playwright (E2E 중심) | 폼 제출 플로우 등 사용자 시나리오 검증에 적합 |
| Backend | BaaS (bkend.ai) / Custom Server | bkend.ai | 문의/구독 데이터 저장만 필요한 경량 요구사항 |

### 7.3 Clean Architecture Approach

```
Selected Level: Dynamic

Folder Structure Preview:
src/components/, src/features/(posts, inquiry, subscribe),
src/services/, src/types/, src/lib/bkend.ts, .mcp.json
```

---

## 8. Convention Prerequisites

### 8.1 Existing Project Conventions

- [ ] `CLAUDE.md` has coding conventions section — 없음
- [ ] `docs/01-plan/conventions.md` exists — 없음
- [ ] ESLint / Prettier / TypeScript 설정 — 프로젝트 초기화 시 함께 구성 필요

### 8.2 Conventions to Define/Verify

| Category | Current State | To Define | Priority |
|----------|---------------|-----------|:--------:|
| **Naming** | missing | 컴포넌트 PascalCase, 함수 camelCase | High |
| **Folder structure** | missing | features 기반 구조 (posts/inquiry/subscribe) | High |
| **Import order** | missing | 외부 → 내부 → 상대경로 순 | Medium |
| **Environment variables** | missing | bkend.ai 프로젝트 키/토큰 목록화 | Medium |
| **Error handling** | missing | 폼 제출 실패 시 사용자 피드백 패턴 정의 | Medium |

### 8.3 Environment Variables Needed

| Variable | Purpose | Scope | To Be Created |
|----------|---------|-------|:-------------:|
| `NEXT_PUBLIC_BKEND_PROJECT_ID` | bkend.ai 프로젝트 식별 | Client | ☑ |
| `BKEND_API_KEY` | bkend.ai 서버 인증 | Server | ☑ |

---

## 9. Next Steps

1. [ ] 설계 문서 작성 (`homepage.design.md`)
2. [ ] 설계 검토 및 승인
3. [ ] 구현 시작

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 0.1 | 2026-07-28 | Initial draft | dongjo.cheong@gmail.com |
