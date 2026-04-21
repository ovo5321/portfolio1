export interface Activity {
  title: string;
  description: string;
  detailDescription?: string;
  image?: string;
  instagramHandle?: string;
}

export interface PlanningItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  pdfUrl?: string;
}

export interface MotionGraphic {
  title: string;
  type: string;
  videoUrl: string;
}

export interface DesignProject {
  title: string;
  imageUrl: string;
}

export type Section = "About" | "Activities" | "콘텐츠 기획안" | "모션그래픽" | "디자인" | "Contact" | null;
