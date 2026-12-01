import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  ChevronDown,
  Flame,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { CategoryType, Listing } from '../types';
import { CATEGORIES, SAFETY_ZONES } from '../data/seedData';
import { formatKrw, formatRelativeTime } from '../lib/supabase';
import { ProductVisual } from './Illustrations';

interface HomeScreenProps {
  listings: Listing[];
  isLoading: boolean;
  likedIds: string[];
  onSelectListing: (listing: Listing) => void;
  onOpenSafetyZones: () => void;
  notifications: { id: string; title: string; time: string }[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  listings,
  isLoading,
  likedIds,
  onSelectListing,
  onOpenSafetyZones,
  notifications,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('전체');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('전체');
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'likes' | 'price'>('latest');
  const [showNotifications, setShowNotifications] = useState(false);

  const matchesCategory = (item: Listing, cat: CategoryType) => {
    if (cat === '전체') return true;
    if (item.category === cat) return true;
    if (cat === '실습 기자재/노트북') {
      return (
        item.category.includes('실습') ||
        item.category.includes('기자재') ||
        item.category.includes('노트북')
      );
    }
    if (cat === '학과 잠바/굿즈') {
      return item.category.includes('잠바') || item.category.includes('굿즈') || item.category.includes('과잠');
    }
    return item.category.includes(cat);
  };

  const trendingListings = useMemo(() => {
    const explicitTrending = listings.filter((item) => item.is_trending);
    if (explicitTrending.length >= 2) return explicitTrending;
    const mac = listings.find((l) => l.title.includes('맥북'));
    const calc = listings.find((l) => l.title.includes('계산기'));
    const picked = [mac, calc, ...listings.filter((l) => l !== mac && l !== calc)].filter(
      (x): x is Listing => Boolean(x)
    );
    return picked.slice(0, 4);
  }, [listings]);

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const base = listings.filter((item) => {
      if (!matchesCategory(item, selectedCategory)) return false;
      if (selectedZoneFilter !== '전체' && !item.campus_zone.includes(selectedZoneFilter)) {
        return false;
      }
      if (query) {
        const hay = `${item.title} ${item.description} ${item.category} ${item.campus_zone} ${item.seller_dept}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'likes') {
      return [...base].sort((a, b) => b.likes_count - a.likes_count);
    }
    if (sortBy === 'price') {
      return [...base].sort((a, b) => a.price_krw - b.price_krw);
    }
    return [...base].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, [listings, selectedCategory, selectedZoneFilter, searchQuery, sortBy]);

  const cycleSort = () => {
    setSortBy((prev) => (prev === 'latest' ? 'likes' : prev === 'likes' ? 'price' : 'latest'));
  };

  const sortLabel = sortBy === 'latest' ? '최신순' : sortBy === 'likes' ? '찜 많은순' : '낮은 가격순';

  const shortZoneLabel = (zone: string) => {
    if (zone.includes('7호관')) return '7호관 앞';
    if (zone.includes('학생회관')) return '학생회관 로비';
    if (zone.includes('도서관')) return '도서관 앞';
    if (zone.includes('정문') || zone.includes('후문')) return '정문/후문';
    return zone.split(',')[0].trim();
  };

  const todayTradesCount = 142 + Math.max(0, listings.length - 6);

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FC] pb-6">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAEDF5]">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            type="button"
            onClick={() => setShowZoneDropdown((prev) => !prev)}
            className="flex items-center gap-1.5 text-left cursor-pointer group"
          >
            <MapPin className="w-[18px] h-[18px] text-[#4C47E8] shrink-0" strokeWidth={2.5} />
            <span className="text-[16px] font-extrabold text-[#111827] tracking-tight truncate max-w-[215px]">
              {selectedZoneFilter === '전체'
                ? '인하공전 캠퍼스 · 미추홀구'
                : `인하공전 · ${selectedZoneFilter}`}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#64748B] transition-transform ${
                showZoneDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setShowNotifications(false);
              }}
              aria-label="상품 검색"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-[#4C47E8] text-white'
                  : 'bg-[#F3F5FA] text-[#1E293B] hover:bg-[#E7EBF5]'
              }`}
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-[18px] h-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNotifications((prev) => !prev);
                setShowZoneDropdown(false);
              }}
              aria-label="알림 보기"
              className="relative w-10 h-10 rounded-full bg-[#F3F5FA] text-[#1E293B] hover:bg-[#E7EBF5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Bell className="w-[18px] h-[18px]" />
              {notifications.length > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FA5A2E] ring-2 ring-white" />
              )}
            </button>
          </div>
        </div>

        {/* Campus Zone Quick Filter Dropdown */}
        {showZoneDropdown && (
          <div className="px-4 pb-3 pt-1 bg-white border-t border-[#F1F3F8]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-bold text-[#64748B]">캠퍼스 거래 구역 필터</span>
              <button
                type="button"
                onClick={() => {
                  setShowZoneDropdown(false);
                  onOpenSafetyZones();
                }}
                className="text-[12px] font-bold text-[#4C47E8] cursor-pointer"
              >
                안전구역 지도 보기 →
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['전체', ...SAFETY_ZONES.map((z) => z.name)].map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => {
                    setSelectedZoneFilter(zone);
                    setShowZoneDropdown(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    selectedZoneFilter === zone
                      ? 'bg-[#4C47E8] text-white'
                      : 'bg-[#F3F5FA] text-[#475569] hover:bg-[#E6EAF5]'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inline Live Search Bar */}
        {searchOpen && (
          <div className="px-4 pb-3 pt-1 bg-white border-t border-[#F1F3F8]">
            <div className="flex items-center gap-2 bg-[#F4F6FA] border border-[#DDE2EE] focus-within:border-[#4C47E8] focus-within:bg-white rounded-xl px-3.5 h-11 transition-colors">
              <Search className="w-4 h-4 text-[#64748B] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="전공서적, 학과명, 맥북, 계산기 검색..."
                className="w-full bg-transparent text-[14px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#94A3B8] hover:text-[#475569] cursor-pointer"
                  aria-label="검색어 지우기"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Notifications Drawer */}
        {showNotifications && (
          <div className="px-4 pb-3.5 pt-2 bg-white border-t border-[#F1F3F8] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#111827]">캠퍼스 거래 알림</span>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="text-[12px] text-[#64748B] cursor-pointer"
              >
                닫기
              </button>
            </div>
            {notifications.map((n) => (
              <div
                key={n.id}
                className="bg-[#F8F9FC] border border-[#EAEDF5] rounded-xl px-3 py-2.5 flex items-center justify-between gap-2"
              >
                <span className="text-[12.5px] font-medium text-[#1E293B]">{n.title}</span>
                <span className="text-[11px] text-[#94A3B8] shrink-0">{n.time}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Feed Content */}
      <div className="px-4 pt-3.5 space-y-5">
        {/* Live Campus Transactions Banner */}
        <div className="bg-[#EEF0FF] border border-[#E0E4FF] rounded-2xl px-3.5 py-3 flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#4C47E8] text-white flex items-center justify-center shrink-0 shadow-xs">
            <GraduationCap className="w-5 h-5" />
          </span>
          <p className="text-[13px] font-bold text-[#3730A3] leading-snug">
            오늘 인하공전 <span className="tabular-nums">{todayTradesCount}건</span> 거래 성사 · 28개 학과 3,840명 인증 완료
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-0.5">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#4C47E8] text-white shadow-[0_3px_10px_rgba(76,71,232,0.28)]'
                    : 'bg-white border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Section 1: Trending Carousel (hide when searching) */}
        {!searchQuery.trim() && selectedCategory === '전체' && selectedZoneFilter === '전체' && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-[16px] font-extrabold text-[#111827] tracking-tight">
                <Flame className="w-[18px] h-[18px] text-[#FA5A2E] fill-[#FA5A2E]" />
                <span>개강·실습 시즌 인기 급상승</span>
              </h2>
              <span className="text-[12px] font-semibold text-[#64748B]">실시간</span>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
              {trendingListings.map((item, idx) => {
                const isHotSolid = idx === 0 || (item.urgency_badge?.includes('조회') ?? false);
                const badgeText =
                  item.urgency_badge || (idx === 0 ? '방금 12명 조회' : '단 1개 남음');
                return (
                  <button
                    key={`trend-${item.id}`}
                    type="button"
                    onClick={() => onSelectListing(item)}
                    className="w-[176px] shrink-0 text-left bg-white rounded-2xl border border-[#EAEDF5] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:border-[#C7D2FE] transition-all cursor-pointer group"
                  >
                    <div className="relative h-[126px] w-full bg-[#F4F6FA] overflow-hidden">
                      <ProductVisual
                        listing={item}
                        className="w-full h-full group-hover:scale-[1.03] transition-transform duration-200"
                      />
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs ${
                          isHotSolid
                            ? 'bg-[#FA5A2E] text-white'
                            : 'bg-[#FFF0EB] text-[#D94A22] border border-[#FFDCD0]'
                        }`}
                      >
                        {badgeText}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="text-[14px] font-bold text-[#111827] leading-snug line-clamp-2 min-h-[38px]">
                        {item.title}
                      </p>
                      <p className="text-[16px] font-extrabold text-[#111827] mt-1.5 tabular-nums">
                        {formatKrw(item.price_krw)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 2: Latest Campus Listings */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-extrabold text-[#111827] tracking-tight">
              {searchQuery.trim()
                ? `'${searchQuery.trim()}' 검색 결과 (${filteredListings.length})`
                : '방금 올라온 캠퍼스 매물'}
            </h2>
            <button
              type="button"
              onClick={cycleSort}
              className="text-[12px] font-semibold text-[#64748B] hover:text-[#4C47E8] transition-colors cursor-pointer"
            >
              {sortLabel}
            </button>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl border border-[#EAEDF5] p-3.5 flex gap-3.5 animate-pulse"
                >
                  <div className="w-[92px] h-[92px] rounded-xl bg-[#EEF1F7] shrink-0" />
                  <div className="flex-1 space-y-2.5 py-1">
                    <div className="h-4 w-32 bg-[#EEF1F7] rounded-full" />
                    <div className="h-5 w-full bg-[#EEF1F7] rounded-md" />
                    <div className="h-5 w-24 bg-[#EEF1F7] rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EAEDF5] p-8 text-center space-y-2.5">
              <p className="text-[15px] font-bold text-[#1E293B]">
                조건에 맞는 캠퍼스 매물이 아직 없어요
              </p>
              <p className="text-[13px] text-[#64748B]">
                다른 카테고리를 선택하거나 검색어를 바꿔 보세요.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('전체');
                  setSelectedZoneFilter('전체');
                  setSearchQuery('');
                }}
                className="mt-2 px-4 py-2 rounded-xl bg-[#EEF0FF] text-[#4C47E8] text-[13px] font-bold cursor-pointer"
              >
                필터 초기화
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredListings.map((item) => {
                const isLiked = likedIds.includes(item.id);
                const isMicrowaveStyle =
                  item.campus_zone.includes('후문') || item.urgency_badge === '후문 자취촌';
                const deptYearMatch = item.seller_dept.match(/\d{2}학번/);
                const verifiedBadge = deptYearMatch ? `인증 ${deptYearMatch[0]}` : '인증 학우';

                return (
                  <article
                    key={item.id}
                    onClick={() => onSelectListing(item)}
                    className="bg-white rounded-2xl border border-[#EAEDF5] p-3.5 flex gap-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:border-[#C7D2FE] active:scale-[0.995] transition-all cursor-pointer"
                  >
                    {/* Square Thumbnail */}
                    <div className="w-[92px] h-[92px] rounded-xl bg-[#F4F6FA] border border-[#EEF1F7] overflow-hidden shrink-0">
                      <ProductVisual listing={item} className="w-full h-full" />
                    </div>

                    {/* Right Info Stack */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        {/* Badges Row */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {item.urgency_badge === '안전결제' || (item.escrow_enabled && !item.urgency_badge) ? (
                            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4C47E8] text-[11px] font-bold px-2 py-0.5 rounded-full">
                              <ShieldCheck className="w-3 h-3" />
                              안전결제
                            </span>
                          ) : isMicrowaveStyle ? (
                            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4C47E8] text-[11px] font-bold px-2 py-0.5 rounded-full">
                              <MapPin className="w-3 h-3" />
                              후문 자취촌
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4C47E8] text-[11px] font-bold px-2 py-0.5 rounded-full">
                              <BadgeCheck className="w-3 h-3" />
                              {item.urgency_badge || verifiedBadge}
                            </span>
                          )}

                          {item.likes_count >= 8 || isLiked ? (
                            <span className="inline-flex items-center gap-0.5 bg-[#FFF0EB] text-[#D94A22] text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums">
                              <Flame className="w-3 h-3 fill-[#FA5A2E] text-[#FA5A2E]" />
                              {item.likes_count}명 찜
                            </span>
                          ) : isMicrowaveStyle ? (
                            <span className="text-[11.5px] font-medium text-[#64748B] tabular-nums">
                              관심 {item.likes_count} · 채팅 {item.chats_count ?? 2}
                            </span>
                          ) : (
                            <span className="text-[11.5px] font-medium text-[#94A3B8]">
                              {formatRelativeTime(item.created_at)}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="text-[15px] font-bold text-[#111827] leading-snug line-clamp-2 mt-1.5">
                          {item.title}
                        </h3>
                      </div>

                      {/* Price & Location Row */}
                      <div className="flex items-center justify-between gap-2 mt-2">
                        <span className="text-[16px] font-extrabold text-[#111827] tabular-nums">
                          {formatKrw(item.price_krw)}
                        </span>
                        {isMicrowaveStyle ? (
                          <span className="text-[12px] font-bold text-[#D94A22] whitespace-nowrap">
                            직거래 우대
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#64748B] whitespace-nowrap truncate max-w-[115px]">
                            <MapPin className="w-3.5 h-3.5 text-[#4C47E8] shrink-0" />
                            <span className="truncate">{shortZoneLabel(item.campus_zone)}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
