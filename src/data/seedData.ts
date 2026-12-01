import type {
  CampusZoneName,
  CategoryType,
  ChatMessage,
  FreeTimeSlot,
  Listing,
  SafetyZoneInfo,
  UserProfile,
} from '../types';

export const CATEGORIES: CategoryType[] = [
  '전체',
  '전공서적',
  '실습 기자재/노트북',
  '자취용품',
  '학과 잠바/굿즈',
];

export const ENROLL_CATEGORIES: Exclude<CategoryType, '전체'>[] = [
  '전공서적',
  '실습 기자재/노트북',
  '자취용품',
  '학과 잠바/굿즈',
];

export const SAFETY_ZONES: SafetyZoneInfo[] = [
  {
    id: 'zone-7',
    name: '7호관/종합관 앞',
    shortName: '7호관 앞',
    landmark: '7호관/종합관 앞 벤치 (공식 CCTV 안전구역)',
    cctvCount: 4,
    hours: '24시간 CCTV 상시 가동',
    traffic: '매우 높음 · 공강 이동 중심',
    badgeText: '추천',
    mapX: 50,
    mapY: 54,
  },
  {
    id: 'zone-lib',
    name: '도서관 앞',
    shortName: '도서관 앞',
    landmark: '학술정보관(도서관) 1층 로비 입구',
    cctvCount: 3,
    hours: '07:00 ~ 23:00 상시 출입',
    traffic: '높음 · 전공서적 직거래 최다',
    badgeText: '서적 인기',
    mapX: 30,
    mapY: 36,
  },
  {
    id: 'zone-union',
    name: '학생회관 로비',
    shortName: '학생회관 로비',
    landmark: '학생회관 1층 편의점 앞 휴게 테이블',
    cctvCount: 5,
    hours: '24시간 밝은 실내 조명',
    traffic: '매우 높음 · 우천 시 최적',
    badgeText: '실내 안심',
    mapX: 68,
    mapY: 40,
  },
  {
    id: 'zone-gate',
    name: '정문/후문',
    shortName: '정문/후문',
    landmark: '인하공전 정문 경비실 옆 / 후문 자취촌 입구',
    cctvCount: 6,
    hours: '24시간 경비실 인접',
    traffic: '높음 · 자취용품 거래 추천',
    badgeText: '경비실 인접',
    mapX: 20,
    mapY: 74,
  },
];

export const CAMPUS_ZONE_NAMES: CampusZoneName[] = SAFETY_ZONES.map((z) => z.name);

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: '이지은',
  dept: '항공경영과 24학번',
  studentId: '20241234',
  email: '20241234@itc.ac.kr',
  verifiedMethod: 'webmail',
  mannerGpa: 4.4,
  tradesCount: 18,
  responseRate: 98,
  avgResponseMin: 4,
  freeTimes: ['오늘(화) 12:20~12:40 점심', '내일(수) 14:10~14:30 공강', '목요일 15:00~16:30 공강'],
};

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60 * 1000).toISOString();

export const SEED_LISTINGS: Listing[] = [
  {
    id: 'seed-java-book',
    title: '[컴퓨터정보과] 자바 프로그래밍 전공서적 (A+ 필기)',
    price_krw: 14000,
    category: '전공서적',
    condition: '깔끔한 필기',
    description:
      '이번 학기 A+ 받은 핵심 정리 필기 포함되어 있어요! 중요 시험 포인트만 연필과 형광펜으로 깔끔하게 표시했고, 찢어지거나 오염된 페이지 전혀 없습니다.\n화/목 공강에 7호관 앞에서 바로 직거래 가능해요 :)',
    seller_name: '김민수',
    seller_dept: '컴퓨터정보과 23학번',
    campus_zone: '7호관/종합관 앞',
    free_time: '점심 12~13시',
    escrow_enabled: true,
    urgency_badge: '인증 23학번',
    likes_count: 9,
    image_url: null,
    created_at: minsAgo(3),
    views_count: 48,
    chats_count: 4,
    is_trending: false,
    fallback_art: 'java_book',
  },
  {
    id: 'seed-varsity-jacket',
    title: '인하공전 항공운항/기계과 학과 잠바 L (실착 2회)',
    price_krw: 38000,
    category: '학과 잠바/굿즈',
    condition: '새 상품급',
    description:
      '사이즈 미스로 실착 2회만 하고 드라이클리닝 후 보관한 학과 과잠입니다. 보풀이나 오염 전혀 없고 소매 시보리도 짱짱해요. 학생회관 로비에서 사이즈 확인 후 거래하셔도 됩니다!',
    seller_name: '박서연',
    seller_dept: '항공운항과 24학번',
    campus_zone: '학생회관 로비',
    free_time: '오후 공강 14~16시',
    escrow_enabled: true,
    urgency_badge: '안전결제',
    likes_count: 14,
    image_url: null,
    created_at: minsAgo(8),
    views_count: 62,
    chats_count: 5,
    is_trending: false,
    fallback_art: 'jacket',
  },
  {
    id: 'seed-microwave',
    title: '인하대 후문 자취방 미니 전자레인지 급처',
    price_krw: 32000,
    category: '자취용품',
    condition: '사용감 있음',
    description:
      '졸업으로 자취방 정리하면서 20L 화이트 미니 전자레인지 급처합니다! 내부 스팀 세척 완료했고 회전판·타이머 모두 정상 작동해요. 후문 자취촌 입구 직거래 우대합니다.',
    seller_name: '최도현',
    seller_dept: '건축과 22학번',
    campus_zone: '정문/후문',
    free_time: '수업 직후 17시~',
    escrow_enabled: true,
    urgency_badge: '후문 자취촌',
    likes_count: 6,
    image_url: null,
    created_at: minsAgo(19),
    views_count: 39,
    chats_count: 3,
    is_trending: false,
    fallback_art: 'microwave',
  },
  {
    id: 'seed-macbook-m2',
    title: '맥북 에어 M2 실습용',
    price_krw: 890000,
    category: '실습 기자재/노트북',
    condition: '새 상품급',
    description:
      '실습 프로젝트용으로 사용하던 맥북 에어 M2 미드나이트 256GB입니다. 배터리 사이클 42회, 성능 최대치 98%이며 풀박스 + 정품 충전기 + 파우치 함께 드려요. 7호관 앞 안전구역에서 직접 상태 확인 후 에스크로 정산 원합니다.',
    seller_name: '정우진',
    seller_dept: '정보통신공학과 23학번',
    campus_zone: '7호관/종합관 앞',
    free_time: '점심 12~13시',
    escrow_enabled: true,
    urgency_badge: '방금 12명 조회',
    likes_count: 21,
    image_url: null,
    created_at: minsAgo(35),
    views_count: 124,
    chats_count: 7,
    is_trending: true,
    fallback_art: 'macbook',
  },
  {
    id: 'seed-calculator',
    title: '공학용 계산기 fx-570EX',
    price_krw: 18000,
    category: '실습 기자재/노트북',
    condition: '새 상품급',
    description:
      '카시오 fx-570EX 정품 공학용 계산기입니다. 중간/기말고사 때만 사용해서 기스 거의 없고 보호 커버도 깨끗해요. 건전지 새로 교체해 두었습니다!',
    seller_name: '한소희',
    seller_dept: '기계공학과 24학번',
    campus_zone: '도서관 앞',
    free_time: '오후 공강 14~16시',
    escrow_enabled: true,
    urgency_badge: '단 1개 남음',
    likes_count: 11,
    image_url: null,
    created_at: minsAgo(52),
    views_count: 85,
    chats_count: 4,
    is_trending: true,
    fallback_art: 'calculator',
  },
  {
    id: 'seed-math-book',
    title: '공학수학 1 전공서적 (필기 깔끔)',
    price_krw: 14000,
    category: '전공서적',
    condition: '깔끔한 필기',
    description:
      '1학기 공학수학 강의 공식 교재입니다. 1~3단원만 연필로 풀이 체크되어 있고 뒷부분은 새 책처럼 깨끗해요. 도서관 앞이나 7호관 앞에서 공강 시간에 바로 건네드릴 수 있어요.',
    seller_name: '이지은',
    seller_dept: '항공경영과 24학번',
    campus_zone: '도서관 앞',
    free_time: '점심 12~13시',
    escrow_enabled: true,
    urgency_badge: '인증 24학번',
    likes_count: 5,
    image_url: null,
    created_at: minsAgo(90),
    views_count: 29,
    chats_count: 2,
    is_trending: false,
    fallback_art: 'math_book',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'peer',
    text: '안녕하세요! 오늘 수업 끝나고 7호관 앞에서 바로 거래 가능하세요?',
    time: '11:42',
  },
  {
    id: 'msg-2',
    sender: 'me',
    text: '네 좋아요! 제 공강 시간표랑 맞춰볼게요',
    time: '11:43',
  },
];

export const RECOMMENDED_SLOTS: FreeTimeSlot[] = [
  {
    id: 'slot-1',
    label: '오늘(화) 12:20~12:40 점심',
    day: '오늘(화)',
    timeRange: '12:20~12:40',
  },
  {
    id: 'slot-2',
    label: '내일(수) 14:10~14:30 공강',
    day: '내일(수)',
    timeRange: '14:10~14:30',
  },
];

export const PURCHASE_HISTORY = [
  {
    id: 'buy-1',
    title: '항공서비스 영어 회화 교재 (CD 포함)',
    price_krw: 11000,
    seller: '송하늘 · 항공운항과 23학번',
    zone: '학생회관 로비',
    date: '이번 주 월요일',
    status: '거래 완료',
  },
  {
    id: 'buy-2',
    title: '아이패드 에어 5세대 전용 블루투스 키보드',
    price_krw: 29000,
    seller: '오태민 · 디지털마케팅공학과 22학번',
    zone: '7호관/종합관 앞',
    date: '지난주 목요일',
    status: '거래 완료',
  },
  {
    id: 'buy-3',
    title: '자취방 미니 탁상 LED 스탠드',
    price_krw: 9000,
    seller: '윤채원 · 실내건축과 24학번',
    zone: '정문/후문',
    date: '2주 전',
    status: '거래 완료',
  },
];

export const MANNER_REVIEWS = [
  { text: '학생회관 로비에서 시간 딱 맞춰 와주셨어요!', count: 11 },
  { text: '실습 장비가 설명 그대로 깨끗해요', count: 7 },
  { text: '답장이 빨라서 공강에 편하게 거래했어요', count: 9 },
];

export const RECOMMENDED_PRICE_BY_CATEGORY: Record<string, number[]> = {
  전공서적: [12000, 14000, 16000],
  '실습 기자재/노트북': [18000, 45000, 120000],
  자취용품: [15000, 25000, 35000],
  '학과 잠바/굿즈': [28000, 35000, 42000],
};
