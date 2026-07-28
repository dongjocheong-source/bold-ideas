// Design Ref: §4 API Specification — bkend.ai BaaS client placeholder.
// Not wired up yet: Infrastructure layer (src/features/*/api/) currently uses
// in-memory mock data. Once a bkend.ai project exists, replace the mock
// implementations there with calls through this client.

export const bkendConfig = {
  projectId: process.env.NEXT_PUBLIC_BKEND_PROJECT_ID ?? "",
  apiKey: process.env.BKEND_API_KEY ?? "",
};
