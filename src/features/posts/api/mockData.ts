import type { Post } from "@/features/posts/domain/post";

// Design Ref: §8.5 Seed Data Requirements — 3 posts minimum, all fields populated.
export const mockPosts: Post[] = [
  {
    id: "1",
    title: "모던 홈페이지를 만들 때 놓치기 쉬운 3가지",
    slug: "modern-homepage-mistakes",
    excerpt: "화려한 비주얼보다 먼저 챙겨야 할 기본기를 정리했습니다.",
    content:
      "홈페이지를 새로 만들 때 가장 먼저 고민하는 건 대개 색상과 레이아웃입니다. 하지만 실제로 방문자의 체류 시간을 좌우하는 건 로딩 속도, 명확한 CTA, 그리고 모바일 대응입니다. 이 글에서는 화려함보다 먼저 챙겨야 할 세 가지 기본기를 정리합니다.",
    publishedAt: "2026-07-01T09:00:00.000Z",
  },
  {
    id: "2",
    title: "블로그형 콘텐츠 구조 설계하기",
    slug: "designing-blog-content-structure",
    excerpt: "글 목록과 상세 페이지만으로도 충분히 확장 가능한 구조를 만드는 법.",
    content:
      "처음부터 카테고리, 태그, 검색까지 모두 구현할 필요는 없습니다. 글 목록과 상세 페이지라는 최소 단위로 시작해도, 도메인 계층을 잘 분리해두면 이후 기능을 붙이기 훨씬 수월합니다. 이 글에서는 최소 구조에서 확장 구조로 넘어가는 설계 원칙을 소개합니다.",
    publishedAt: "2026-07-10T09:00:00.000Z",
  },
  {
    id: "3",
    title: "구독/문의 폼, 작지만 중요한 리드 채널",
    slug: "subscribe-inquiry-lead-channel",
    excerpt: "복잡한 CRM 없이도 리드를 놓치지 않는 최소한의 폼 설계.",
    content:
      "이메일 구독과 문의 폼은 사이트에서 가장 단순한 기능이지만, 리드를 수집하는 첫 관문입니다. 유효성 검증, 중복 방지, 명확한 성공/실패 피드백만 제대로 갖춰도 방문자 전환율을 크게 개선할 수 있습니다.",
    publishedAt: "2026-07-20T09:00:00.000Z",
  },
];
