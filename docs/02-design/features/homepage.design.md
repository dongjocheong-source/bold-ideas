---
template: design
version: 1.3
feature: homepage
---

# homepage Design Document

> **Summary**: 글 목록/상세 + 문의·구독 폼을 갖춘 모던/대담한 블로그형 홈페이지, Clean Architecture 4계층 구조
>
> **Project**: bkit - Starter
> **Version**: 0.1
> **Author**: dongjo.cheong@gmail.com
> **Date**: 2026-07-28
> **Status**: Draft
> **Planning Doc**: [homepage.plan.md](../../01-plan/features/homepage.plan.md)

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

### 1.1 Design Goals

- 콘텐츠(글) 탐색 흐름과 리드 수집(문의/구독) 흐름을 서로 독립적인 도메인으로 분리해 설계한다
- Presentation이 Infrastructure(bkend.ai)를 직접 알지 못하도록 계층을 분리해, 추후 백엔드 교체나 기능 확장에 유연하게 대응한다
- 모던/대담한 톤을 Tailwind 디자인 토큰으로 일관되게 적용한다

### 1.2 Design Principles

- Single Responsibility: 각 feature(posts/inquiry/subscribe)는 자신의 도메인만 책임진다
- Dependency Inversion: Presentation → Application → Domain, Infrastructure → Domain (Domain은 외부 의존성 없음)
- Extensible architecture: 새 콘텐츠 타입이나 폼이 추가되어도 기존 계층 구조를 그대로 재사용

---

## 2. Architecture Options

### 2.0 Architecture Comparison

| Criteria | Option A: Minimal | Option B: Clean | Option C: Pragmatic |
|----------|:-:|:-:|:-:|
| **Approach** | Least change, max reuse | Best separation, most maintainable | Good boundaries, balanced |
| **New Files** | 8 | 22 | 14 |
| **Modified Files** | 0 | 0 | 0 |
| **Complexity** | Low | High | Medium |
| **Maintainability** | Medium | High | High |
| **Effort** | Low | High | Medium |
| **Risk** | Low (coupled) | Low (clean) | Low (balanced) |
| **Recommendation** | Quick wins, hotfixes | Long-term projects | Default choice |

**Selected**: Option B — **Rationale**: 사용자가 장기적인 유지보수성과 체계적인 계층 분리를 우선순위로 선택함. posts/inquiry/subscribe 3개 도메인이 향후 확장(카테고리, CMS 등)될 가능성을 고려해 초기부터 Clean Architecture 4계층을 적용.

> 아래 상세 설계는 Option B(Clean Architecture) 기준으로 작성됨.

### 2.1 Component Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  bkend.ai   │────▶│  MongoDB    │
│  (Next.js)  │     │  REST API   │     │  (Storage)  │
└─────────────┘     └─────────────┘     └─────────────┘
```

### BaaS Architecture (Dynamic Level)

```
Client (Next.js) -> bkend.ai Service API (REST) -> MongoDB
                 <-> MCP (schema management)
              Claude Code
```

### 2.2 Data Flow

```
[홈/글 목록/글 상세]
User Navigation → Application(postService) → Infrastructure(postApi) → bkend.ai GET → Domain(Post) → UI 렌더링

[문의/구독 폼]
User Input → Presentation(react-hook-form 검증) → Application(inquiryService/subscribeService)
→ Infrastructure(inquiryApi/subscribeApi) → bkend.ai POST → 성공/실패 응답 → UI 피드백
```

### 2.3 Dependencies

| Component | Depends On | Purpose |
|-----------|-----------|---------|
| PostList / PostDetail (Presentation) | postService (Application) | 글 데이터 조회 위임 |
| InquiryForm / SubscribeForm (Presentation) | inquiryService / subscribeService (Application) | 폼 제출 로직 위임 |
| postService / inquiryService / subscribeService (Application) | Post/Inquiry/Subscriber (Domain), postApi/inquiryApi/subscribeApi (Infrastructure) | 도메인 규칙 적용 + 저장소 호출 |
| postApi / inquiryApi / subscribeApi (Infrastructure) | Post/Inquiry/Subscriber (Domain) | bkend.ai REST 호출 결과를 도메인 타입으로 매핑 |

---

## 3. Data Model

### 3.1 Entity Definition

```typescript
// Post
interface Post {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  title: string;
  slug: string;
  content: string;       // 마크다운 또는 리치텍스트 본문
  excerpt: string;       // 목록/홈 미리보기용 요약
  publishedAt: Date;
}

// Inquiry
interface Inquiry {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
  message: string;
}

// Subscriber
interface Subscriber {
  id: string;
  createdAt: Date;
  email: string;         // unique
}
```

### 3.2 Entity Relationships

```
[Post] - 독립 엔티티 (관계 없음)
[Inquiry] - 독립 엔티티
[Subscriber] - 독립 엔티티 (email unique)
```

### MongoDB Collection Schema (Dynamic Level - bkend.ai)

**posts**

| Field | Type | Required | Unique | Description |
|-------|------|----------|--------|-------------|
| _id | ObjectId | auto | auto | System generated |
| title | String | ✓ | - | 글 제목 |
| slug | String | ✓ | ✓ | URL 식별자 |
| content | String | ✓ | - | 본문 |
| excerpt | String | ✓ | - | 요약 |
| publishedAt | Date | ✓ | - | 발행일 |
| createdAt | Date | auto | - | 생성 시각 |
| updatedAt | Date | auto | - | 수정 시각 |

**inquiries**

| Field | Type | Required | Unique | Description |
|-------|------|----------|--------|-------------|
| _id | ObjectId | auto | auto | System generated |
| name | String | ✓ | - | 문의자 이름 |
| email | String | ✓ | - | 문의자 이메일 |
| message | String | ✓ | - | 문의 내용 |
| createdAt | Date | auto | - | 제출 시각 |

**subscribers**

| Field | Type | Required | Unique | Description |
|-------|------|----------|--------|-------------|
| _id | ObjectId | auto | auto | System generated |
| email | String | ✓ | ✓ | 구독 이메일 |
| createdAt | Date | auto | - | 구독 시각 |

---

## 4. API Specification

### BaaS API (Dynamic Level)

Dynamic 레벨은 bkend.ai 자동 생성 REST API를 사용한다. 테이블 생성 시 CRUD 엔드포인트가 자동 생성되므로 별도 서버 API 구현이 필요 없다.
참고: MCP tool `4_howto_implement_data_crud`

### 4.1 Endpoint List

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | /api/posts | 전체 글 목록 조회 | 불필요 (공개) |
| GET | /api/posts/:slug | 글 상세 조회 | 불필요 (공개) |
| POST | /api/inquiries | 문의 등록 | 불필요 (공개) |
| POST | /api/subscribers | 구독 등록 | 불필요 (공개) |

### 4.2 Detailed Specification

#### `GET /api/posts`

**Response (200 OK):**
```json
{
  "data": [
    { "id": "string", "title": "string", "slug": "string", "excerpt": "string", "publishedAt": "2026-07-28T00:00:00Z" }
  ],
  "pagination": { "total": 0 }
}
```

#### `GET /api/posts/:slug`

**Response (200 OK):**
```json
{
  "data": { "id": "string", "title": "string", "slug": "string", "content": "string", "publishedAt": "2026-07-28T00:00:00Z" }
}
```

**Error Responses:**
- `404 Not Found`: 존재하지 않는 slug

#### `POST /api/inquiries`

**Request:**
```json
{ "name": "string", "email": "string", "message": "string" }
```

**Response (201 Created):**
```json
{ "id": "string", "name": "string", "email": "string", "message": "string", "createdAt": "2026-07-28T00:00:00Z" }
```

**Error Responses:**
- `400 Bad Request`: 필수 필드 누락 또는 이메일 형식 오류

#### `POST /api/subscribers`

**Request:**
```json
{ "email": "string" }
```

**Response (201 Created):**
```json
{ "id": "string", "email": "string", "createdAt": "2026-07-28T00:00:00Z" }
```

**Error Responses:**
- `400 Bad Request`: 이메일 형식 오류
- `409 Conflict`: 이미 구독 중인 이메일

---

## 5. UI/UX Design

### 5.1 Screen Layout

```
┌────────────────────────────────────┐
│  Header (로고, 내비게이션: 홈/글)      │
├────────────────────────────────────┤
│  Hero Section (모던/대담한 비주얼)     │
│  + 최신 글 미리보기 카드 3개            │
├────────────────────────────────────┤
│  구독 폼 (이메일 입력 + 구독 버튼)      │
├────────────────────────────────────┤
│  Footer (문의 폼 링크, SNS 등)        │
└────────────────────────────────────┘
```

### 5.2 User Flow

```
홈(Hero + 최신글) → 글 목록 → 글 상세
                  ↘ 구독 폼 제출
                  ↘ 문의 폼 제출 (Footer 또는 별도 /contact)
```

### 5.3 Component List

| Component | Location | Responsibility |
|-----------|----------|----------------|
| Hero | src/features/home/components/ | 대담한 톤의 첫 화면 비주얼 |
| PostPreviewCard | src/features/posts/components/ | 홈/목록에서 글 요약 카드 표시 |
| PostList | src/features/posts/components/ | 전체 글 리스트 렌더링 |
| PostDetail | src/features/posts/components/ | 글 상세 콘텐츠 렌더링 |
| SubscribeForm | src/features/subscribe/components/ | 이메일 구독 폼 |
| InquiryForm | src/features/inquiry/components/ | 문의 폼 |

### 5.4 Page UI Checklist

#### Home (/)

- [ ] Section: Hero (제목, 서브타이틀, CTA 버튼)
- [ ] Card: 최신 글 미리보기 카드 3개 (제목, 요약, 발행일, "더 읽기" 링크)
- [ ] Form: 구독 폼 (이메일 input, 구독 버튼, 성공/에러 메시지)
- [ ] Link: 글 목록으로 이동하는 네비게이션 링크

#### Posts List (/posts)

- [ ] List: 전체 글 카드 리스트 (제목, 요약, 발행일)
- [ ] Empty state: 글이 없을 때 안내 문구

#### Post Detail (/posts/[slug])

- [ ] Header: 제목, 발행일
- [ ] Content: 본문 렌더링 영역
- [ ] Not found state: 존재하지 않는 slug 접근 시 안내 화면

#### Footer (전 페이지 공통)

- [ ] Form: 문의 폼 (이름 input, 이메일 input, 메시지 textarea, 제출 버튼, 성공/에러 메시지)

---

## 6. Error Handling

### 6.1 Error Code Definition

| Code | Message | Cause | Handling |
|------|---------|-------|----------|
| 400 | Invalid input | 폼 유효성 검증 실패 | 필드별 에러 메시지 표시, 재입력 유도 |
| 404 | Post not found | 존재하지 않는 slug 접근 | 404 안내 화면 + 글 목록으로 돌아가기 링크 |
| 409 | Already subscribed | 중복 이메일 구독 시도 | "이미 구독 중입니다" 메시지 표시 |
| 500 | Internal error | bkend.ai 연동 오류 | 사용자에게 일반 오류 메시지 + 재시도 안내, 콘솔 로그 기록 |

### 6.2 Error Response Format

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "User-friendly message",
    "details": {}
  }
}
```

---

## 7. Security Considerations

- [x] 문의/구독 폼 입력값 XSS/Injection 방지 (react-hook-form + zod 검증, bkend.ai 저장 전 서버 측 재검증)
- [x] 공개 API이므로 별도 인증 없음 — 대신 Rate Limiting으로 폼 스팸 방지
- [ ] 민감 데이터 암호화 — 해당 없음 (문의/구독 데이터는 평문 저장 가능한 수준)
- [x] HTTPS 강제 (배포 환경 기준)
- [x] Rate Limiting: 동일 IP 기준 문의/구독 폼 제출 빈도 제한

---

## 8. Test Plan

### 8.1 Test Scope

| Type | Target | Tool | Phase |
|------|--------|------|-------|
| L1: API Tests | /api/posts, /api/posts/:slug, /api/inquiries, /api/subscribers | curl / Playwright request | Do |
| L2: UI Action Tests | 홈/목록/상세 페이지, 구독·문의 폼 | Playwright | Do |
| L3: E2E Scenario Tests | 방문자 탐색 및 폼 제출 여정 | Playwright | Do |

### 8.2 L1: API Test Scenarios

| # | Endpoint | Method | Test Description | Expected Status | Expected Response |
|---|----------|--------|-----------------|:--------------:|-------------------|
| 1 | /api/posts | GET | 전체 글 목록 반환 | 200 | `.data`는 배열, `.pagination.total` >= 0 |
| 2 | /api/posts/:slug | GET | 존재하는 글 상세 반환 | 200 | `.data.content` 존재 |
| 3 | /api/posts/:slug | GET | 존재하지 않는 slug | 404 | `.error.code` = "NOT_FOUND" |
| 4 | /api/inquiries | POST | 유효한 데이터로 문의 생성 | 201 | `.id` 존재 |
| 5 | /api/inquiries | POST | 필수 필드 누락 | 400 | `.error.details.fieldErrors` 존재 |
| 6 | /api/subscribers | POST | 신규 이메일 구독 | 201 | `.id` 존재 |
| 7 | /api/subscribers | POST | 중복 이메일 구독 | 409 | `.error.code` = "CONFLICT" |

### 8.3 L2: UI Action Test Scenarios

| # | Page | Action | Expected Result | Data Verification |
|---|------|--------|----------------|-------------------|
| 1 | Home | 페이지 로드 | Hero + 최신 글 3개 카드 표시 | DB 데이터 렌더링 (스켈레톤 아님) |
| 2 | Home | 구독 폼 제출 (유효 이메일) | 성공 메시지 표시 | API 201 응답 |
| 3 | Home | 구독 폼 제출 (잘못된 형식) | 유효성 에러 메시지 표시 | API 호출 없음 |
| 4 | Posts List | 페이지 로드 | 전체 글 카드 리스트 표시 | DB 글 개수와 일치 |
| 5 | Post Detail | 글 카드 클릭 후 진입 | 제목/본문 렌더링 | 클릭한 글과 동일한 slug |
| 6 | Footer | 문의 폼 제출 | 성공 메시지 표시 | API 201 응답 |

### 8.4 L3: E2E Scenario Test Scenarios

| # | Scenario | Steps | Success Criteria |
|---|----------|-------|-----------------|
| 1 | 방문자 콘텐츠 탐색 | Home → 최신 글 카드 클릭 → Post Detail(제목+본문 확인) | 모든 데이터가 DB에서 렌더링됨 |
| 2 | 글 목록 탐색 | Home → Posts List → 임의 글 클릭 → Post Detail | 목록과 상세의 제목 일치 |
| 3 | 구독 완료 플로우 | Home → 이메일 입력 → 구독 제출 → 성공 메시지 확인 | 재제출 시 409 처리 확인 |
| 4 | 문의 완료 플로우 | 임의 페이지 → Footer 문의 폼 → 전체 필드 입력 → 제출 → 성공 확인 | 확인 UI 표시 |
| 5 | 에러 핸들링 | 존재하지 않는 slug 접근 → 404 화면 확인, 빈 이메일로 구독 시도 → 유효성 에러 확인 | 사용자에게 명확한 피드백 제공 |

### 8.5 Seed Data Requirements

| Entity | Minimum Count | Key Fields Required |
|--------|:------------:|---------------------|
| Post | 3 | title, slug, content, excerpt, publishedAt (모두 값 존재) |

---

## 9. Clean Architecture

### 9.1 Layer Structure

| Layer | Responsibility | Location |
|-------|---------------|----------|
| **Presentation** | UI 컴포넌트, 페이지, 폼 훅 | `src/app/`, `src/features/*/components/`, `src/features/*/hooks/` |
| **Application** | 유스케이스, 서비스 (조회/생성 로직 조합) | `src/features/*/services/` |
| **Domain** | 엔티티, 타입, 핵심 비즈니스 규칙 | `src/features/*/domain/` |
| **Infrastructure** | bkend.ai API 클라이언트 | `src/features/*/api/`, `src/lib/bkend.ts` |

### 9.2 Dependency Rules

```
┌─────────────────────────────────────────────────────────────┐
│                    Dependency Direction                      │
├─────────────────────────────────────────────────────────────┤
│   Presentation ──→ Application ──→ Domain ←── Infrastructure│
│                          │                                  │
│                          └──→ Infrastructure                │
│                                                             │
│   Rule: 내부 계층은 외부 계층에 의존하지 않는다                  │
│         Domain은 독립적 (외부 의존성 없음)                      │
└─────────────────────────────────────────────────────────────┘
```

### 9.3 File Import Rules

| From | Can Import | Cannot Import |
|------|-----------|---------------|
| Presentation | Application, Domain | Infrastructure 직접 |
| Application | Domain, Infrastructure | Presentation |
| Domain | 없음 (순수 타입/로직) | 모든 외부 계층 |
| Infrastructure | Domain만 | Application, Presentation |

### 9.4 This Feature's Layer Assignment

| Component | Layer | Location |
|-----------|-------|----------|
| Hero, PostPreviewCard, PostList, PostDetail, SubscribeForm, InquiryForm | Presentation | `src/features/*/components/` |
| postService, inquiryService, subscribeService | Application | `src/features/*/services/` |
| Post, Inquiry, Subscriber 타입 | Domain | `src/features/*/domain/` |
| postApi, inquiryApi, subscribeApi | Infrastructure | `src/features/*/api/` |

---

## 10. Coding Convention Reference

### 10.1 Naming Conventions

| Target | Rule | Example |
|--------|------|---------|
| Components | PascalCase | `PostDetail`, `SubscribeForm` |
| Functions | camelCase | `getPostBySlug()`, `handleSubmit()` |
| Constants | UPPER_SNAKE_CASE | `MAX_MESSAGE_LENGTH` |
| Types/Interfaces | PascalCase | `Post`, `Inquiry`, `Subscriber` |
| Files (component) | PascalCase.tsx | `PostDetail.tsx` |
| Files (utility) | camelCase.ts | `formatDate.ts` |
| Folders | kebab-case | `post-detail/`, `subscribe-form/` |

### 10.2 Import Order

```typescript
// 1. External libraries
import { useState } from 'react'

// 2. Internal absolute imports
import { Button } from '@/components/ui'
import { postService } from '@/features/posts/services/postService'

// 3. Relative imports
import { useLocalState } from './hooks'

// 4. Type imports
import type { Post } from '@/features/posts/domain/post'

// 5. Styles
import './styles.css'
```

### 10.3 Environment Variables

| Prefix | Purpose | Scope | Example |
|--------|---------|-------|---------|
| `NEXT_PUBLIC_` | 클라이언트에서 접근 가능 | Browser | `NEXT_PUBLIC_BKEND_PROJECT_ID` |
| `BKEND_` | bkend.ai 서버 인증 | Server only | `BKEND_API_KEY` |

### 10.4 This Feature's Conventions

| Item | Convention Applied |
|------|-------------------|
| Component naming | PascalCase, feature 폴더 하위에 배치 |
| File organization | `features/{posts,inquiry,subscribe,home}/{components,services,domain,api}` |
| State management | 로컬 상태(useState) + react-hook-form, 전역 상태 불필요 |
| Error handling | Application 레이어에서 에러를 표준 `{code, message}` 형태로 변환 후 Presentation에 전달 |

---

## 11. Implementation Guide

### 11.1 File Structure

```
src/
├── app/
│   ├── page.tsx                    # Home
│   ├── posts/page.tsx              # Posts List
│   └── posts/[slug]/page.tsx       # Post Detail
├── features/
│   ├── home/
│   │   └── components/Hero.tsx
│   ├── posts/
│   │   ├── components/{PostPreviewCard,PostList,PostDetail}.tsx
│   │   ├── services/postService.ts
│   │   ├── domain/post.ts
│   │   └── api/postApi.ts
│   ├── subscribe/
│   │   ├── components/SubscribeForm.tsx
│   │   ├── services/subscribeService.ts
│   │   ├── domain/subscriber.ts
│   │   └── api/subscribeApi.ts
│   └── inquiry/
│       ├── components/InquiryForm.tsx
│       ├── services/inquiryService.ts
│       ├── domain/inquiry.ts
│       └── api/inquiryApi.ts
└── lib/bkend.ts
```

### 11.2 Implementation Order

1. [ ] bkend.ai 테이블 정의 (posts, inquiries, subscribers) + `src/lib/bkend.ts` 클라이언트 설정
2. [ ] Domain 타입 정의 (Post, Inquiry, Subscriber)
3. [ ] Infrastructure API 클라이언트 구현 (postApi, inquiryApi, subscribeApi)
4. [ ] Application 서비스 구현 (postService, inquiryService, subscribeService)
5. [ ] Presentation: Home(Hero + 미리보기), Posts List, Post Detail 구현
6. [ ] Presentation: SubscribeForm, InquiryForm 구현 (react-hook-form + zod)
7. [ ] 시드 데이터 작성 (글 3건)
8. [ ] 통합 테스트 및 반응형 점검

### 11.3 Session Guide

#### Module Map

| Module | Scope Key | Description | Estimated Turns |
|--------|-----------|-------------|:---------------:|
| Posts (도메인+인프라+서비스+UI) | `module-1` | 글 목록/상세, bkend.ai posts 연동 | 40-50 |
| Subscribe + Inquiry (폼 2종) | `module-2` | 구독/문의 폼, bkend.ai 연동, 검증 | 35-45 |
| Home (Hero + 통합) | `module-3` | Hero 섹션 + 최신 글 미리보기 + 구독 폼 조립 | 20-30 |

#### Recommended Session Plan

| Session | Phase | Scope | Turns |
|---------|-------|-------|:-----:|
| Session 1 | Plan + Design | 전체 | 30-35 |
| Session 2 | Do | `--scope module-1` | 40-50 |
| Session 3 | Do | `--scope module-2` | 35-45 |
| Session 4 | Do | `--scope module-3` | 20-30 |
| Session 5 | Check + Report | 전체 | 30-40 |

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 0.1 | 2026-07-28 | Initial draft (Option B: Clean Architecture 선택) | dongjo.cheong@gmail.com |
