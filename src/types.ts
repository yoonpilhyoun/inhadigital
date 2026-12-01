export type AppScreen =
  | 'onboarding'
  | 'home'
  | 'safety'
  | 'enroll'
  | 'chat'
  | 'my'
  | 'detail';

export type CategoryType =
  | '전체'
  | '전공서적'
  | '실습 기자재/노트북'
  | '자취용품'
  | '학과 잠바/굿즈';

export type ConditionType = '새 상품급' | '깔끔한 필기' | '사용감 있음';

export type CampusZoneName =
  | '7호관/종합관 앞'
  | '도서관 앞'
  | '학생회관 로비'
  | '정문/후문';

export interface Listing {
  id: string;
  title: string;
  price_krw: number;
  category: string;
  condition: string;
  description: string;
  seller_name: string;
  seller_dept: string;
  campus_zone: string;
  free_time: string;
  escrow_enabled: boolean;
  urgency_badge: string | null;
  likes_count: number;
  image_url: string | null;
  created_at: string;
  // Optional UI-only enrichment fields (not sent to DB)
  views_count?: number;
  chats_count?: number;
  is_trending?: boolean;
  fallback_art?: 'macbook' | 'calculator' | 'java_book' | 'jacket' | 'microwave' | 'math_book' | 'default';
}

export interface NewListingPayload {
  title: string;
  price_krw: number;
  category: string;
  condition: string;
  description: string;
  seller_name: string;
  seller_dept: string;
  campus_zone: string;
  free_time: string;
  escrow_enabled: boolean;
  urgency_badge: string | null;
  likes_count: number;
  image_url: string | null;
  created_at: string;
}

export interface SafetyZoneInfo {
  id: string;
  name: CampusZoneName;
  shortName: string;
  landmark: string;
  cctvCount: number;
  hours: string;
  traffic: string;
  badgeText: string;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
}

export interface ChatMessage {
  id: string;
  sender: 'peer' | 'me' | 'system';
  text: string;
  time: string;
}

export interface FreeTimeSlot {
  id: string;
  label: string;
  day: string;
  timeRange: string;
}

export interface ChatAppointment {
  slotId: string;
  slotLabel: string;
  zone: string;
  confirmed: boolean;
  confirmedAt?: string;
}

export interface UserProfile {
  name: string;
  dept: string;
  studentId: string;
  email: string;
  verifiedMethod: 'webmail' | 'student_id';
  mannerGpa: number;
  tradesCount: number;
  responseRate: number;
  avgResponseMin: number;
  freeTimes: string[];
}
