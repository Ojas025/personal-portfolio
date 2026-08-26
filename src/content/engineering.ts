export type ProjectStatus = "production" | "development" | "research" | "archived";

export interface EngineeringPage {
  slug: string;
  title: string;
  status: ProjectStatus;
}

export const ENGINEERING_PAGES: EngineeringPage[] = [
  { slug: "vouch-ai", title: "vouch.ai", status: "development" },
  { slug: "luna-iris", title: "LUNA-IRIS", status: "production" },
];
