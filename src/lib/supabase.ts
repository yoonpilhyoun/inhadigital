import { createClient } from '@supabase/supabase-js';
import type { Listing, NewListingPayload } from '../types';
import { SEED_LISTINGS } from '../data/seedData';

const SUPABASE_URL = 'https://nwlgmgxioedtjmjqxmvi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ReJvWPSowigjbiaO58874w_4RfxmzwQ';

const LOCAL_LISTINGS_KEY = 'inhatc_market_local_listings_v1';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
  global: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) => globalThis.fetch(input, init),
  },
});

const LISTING_COLUMNS =
  'id, title, price_krw, category, condition, description, seller_name, seller_dept, campus_zone, free_time, escrow_enabled, urgency_badge, likes_count, image_url, created_at';

function readLocalListings(): Listing[] {
  try {
    const raw = localStorage.getItem(LOCAL_LISTINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalListings(items: Listing[]): void {
  try {
    localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function normalizeListing(row: Record<string, unknown>): Listing {
  const title = String(row.title ?? '');
  let fallbackArt: Listing['fallback_art'] = 'default';
  if (title.includes('맥북') || title.toLowerCase().includes('macbook')) fallbackArt = 'macbook';
  else if (title.includes('계산기') || title.includes('fx-570')) fallbackArt = 'calculator';
  else if (title.includes('자바') || title.toLowerCase().includes('java')) fallbackArt = 'java_book';
  else if (title.includes('잠바') || title.includes('과잠')) fallbackArt = 'jacket';
  else if (title.includes('전자레인지')) fallbackArt = 'microwave';
  else if (title.includes('공학수학')) fallbackArt = 'math_book';

  return {
    id: String(row.id ?? `item-${Date.now()}`),
    title,
    price_krw: Number(row.price_krw ?? 0),
    category: String(row.category ?? '전공서적'),
    condition: String(row.condition ?? '깔끔한 필기'),
    description: String(row.description ?? ''),
    seller_name: String(row.seller_name ?? '인하학우'),
    seller_dept: String(row.seller_dept ?? '컴퓨터정보과 23학번'),
    campus_zone: String(row.campus_zone ?? '7호관/종합관 앞'),
    free_time: String(row.free_time ?? '점심 12~13시'),
    escrow_enabled: Boolean(row.escrow_enabled ?? true),
    urgency_badge: row.urgency_badge ? String(row.urgency_badge) : null,
    likes_count: Number(row.likes_count ?? 0),
    image_url: row.image_url ? String(row.image_url) : null,
    created_at: String(row.created_at ?? new Date().toISOString()),
    fallback_art: fallbackArt,
    views_count: 18 + (Number(row.likes_count ?? 0) * 4),
    chats_count: Math.max(1, Math.floor(Number(row.likes_count ?? 0) / 2)),
  };
}

export async function fetchListings(): Promise<{
  listings: Listing[];
  source: 'supabase' | 'fallback';
}> {
  const localExtras = readLocalListings();

  try {
    const { data, error } = await supabase
      .from('listings')
      .select(LISTING_COLUMNS)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    if (data && data.length > 0) {
      const normalized = data.map((row) => normalizeListing(row as Record<string, unknown>));
      // Merge any local-only items that failed to insert previously
      const dbIds = new Set(normalized.map((item) => item.id));
      const onlyLocal = localExtras.filter((item) => item.id.startsWith('local-') && !dbIds.has(item.id));
      const merged = [...onlyLocal, ...normalized].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      return { listings: merged, source: 'supabase' };
    }

    // If Supabase table is currently empty, blend local + curated seed listings
    const mergedFallback = mergeSeedAndLocal(localExtras);
    return { listings: mergedFallback, source: 'supabase' };
  } catch (err) {
    console.warn('[InhaTC Market] Supabase fetch fallback activated:', err);
    return { listings: mergeSeedAndLocal(localExtras), source: 'fallback' };
  }
}

function mergeSeedAndLocal(localItems: Listing[]): Listing[] {
  const map = new Map<string, Listing>();
  for (const seed of SEED_LISTINGS) {
    map.set(seed.id, seed);
  }
  for (const local of localItems) {
    map.set(local.id, local);
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createListing(payload: NewListingPayload): Promise<{
  listing: Listing;
  persistedToDb: boolean;
}> {
  const insertRow = {
    title: payload.title,
    price_krw: payload.price_krw,
    category: payload.category,
    condition: payload.condition,
    description: payload.description,
    seller_name: payload.seller_name,
    seller_dept: payload.seller_dept,
    campus_zone: payload.campus_zone,
    free_time: payload.free_time,
    escrow_enabled: payload.escrow_enabled,
    urgency_badge: payload.urgency_badge,
    likes_count: payload.likes_count,
    image_url: payload.image_url,
    created_at: payload.created_at,
  };

  try {
    const { data, error } = await supabase
      .from('listings')
      .insert([insertRow])
      .select(LISTING_COLUMNS)
      .single();

    if (error || !data) {
      throw error ?? new Error('Insert returned empty data');
    }

    const created = normalizeListing(data as Record<string, unknown>);
    return { listing: created, persistedToDb: true };
  } catch (err) {
    console.warn('[InhaTC Market] Supabase insert fallback activated:', err);
    const localListing: Listing = {
      ...payload,
      id: `local-${Date.now()}`,
      views_count: 1,
      chats_count: 0,
      fallback_art: 'default',
    };
    const existing = readLocalListings();
    saveLocalListings([localListing, ...existing]);
    return { listing: localListing, persistedToDb: false };
  }
}

export async function updateListingLikes(id: string, nextLikes: number): Promise<void> {
  // Always sync local cache if present
  const existing = readLocalListings();
  const idx = existing.findIndex((item) => item.id === id);
  if (idx >= 0) {
    existing[idx] = { ...existing[idx], likes_count: nextLikes };
    saveLocalListings(existing);
  } else {
    const seedMatch = SEED_LISTINGS.find((s) => s.id === id);
    if (seedMatch) {
      saveLocalListings([{ ...seedMatch, likes_count: nextLikes }, ...existing]);
    }
  }

  if (id.startsWith('local-') || id.startsWith('seed-')) {
    return;
  }

  try {
    await supabase
      .from('listings')
      .update({ likes_count: nextLikes })
      .eq('id', id);
  } catch (err) {
    console.warn('[InhaTC Market] Supabase like update skipped:', err);
  }
}

/**
 * Compresses an uploaded image file via HTML5 <canvas> to max width 800px,
 * JPEG quality 0.7, returning a Base64 Data URL string ready for DB storage.
 */
export function compressImageToBase64(file: File, maxWidth = 800, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('이미지 파일을 읽을 수 없습니다.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('이미지 디코딩에 실패했습니다.'));
      img.onload = () => {
        let targetWidth = img.naturalWidth || img.width;
        let targetHeight = img.naturalHeight || img.height;

        if (targetWidth > maxWidth) {
          targetHeight = Math.round((targetHeight * maxWidth) / targetWidth);
          targetWidth = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D 컨텍스트를 생성할 수 없습니다.'));
          return;
        }

        // Fill white backdrop for transparent PNG/WebP sources before JPEG export
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function formatKrw(price: number): string {
  return `${Math.max(0, Math.round(price)).toLocaleString('ko-KR')}원`;
}

export function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 90) return '방금 전';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}시간 전`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay}일 전`;
  return `${date.getMonth() + 1}월 ${date.getDate()}일`;
}
