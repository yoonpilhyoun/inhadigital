import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  LogOut,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import type { Listing, UserProfile } from '../types';
import { MANNER_REVIEWS, PURCHASE_HISTORY } from '../data/seedData';
import { formatKrw } from '../lib/supabase';
import { ProductVisual, StudentAvatar } from './Illustrations';

interface MyInhaScreenProps {
  userProfile: UserProfile;
  listings: Listing[];
  likedIds: string[];
  onSelectListing: (listing: Listing) => void;
  onUpdateFreeTimes: (freeTimes: string[]) => void;
  onRevisitOnboarding: () => void;
  onToast: (message: string) => void;
}

type DrawerType = 'sales' | 'purchases' | 'likes' | 'timetable' | 'escrow' | 'settings' | null;

const TIMETABLE_OPTIONS = [
  '오늘(화) 12:20~12:40 점심',
  '내일(수) 14:10~14:30 공강',
  '목요일 15:00~16:30 공강',
  '금요일 11:00~12:30 오전 공강',
];

export const MyInhaScreen: React.FC<MyInhaScreenProps> = ({
  userProfile,
  listings,
  likedIds,
  onSelectListing,
  onUpdateFreeTimes,
  onRevisitOnboarding,
  onToast,
}) => {
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>(null);

  const mySalesListings = useMemo(() => {
    return listings.filter((item) => item.seller_name === userProfile.name);
  }, [listings, userProfile.name]);

  const likedListings = useMemo(() => {
    return listings.filter((item) => likedIds.includes(item.id));
  }, [listings, likedIds]);

  const salesCount = Math.max(6, mySalesListings.length + 5);
  const likesCount = likedListings.length;
  const gpaPercentage = Math.min(100, Math.round((userProfile.mannerGpa / 4.5) * 100));

  const toggleFreeTimeSlot = (slot: string) => {
    const exists = userProfile.freeTimes.includes(slot);
    const next = exists
      ? userProfile.freeTimes.filter((s) => s !== slot)
      : [...userProfile.freeTimes, slot];
    if (next.length === 0) return;
    onUpdateFreeTimes(next);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FC] pb-8">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAEDF5] px-4 h-14 flex items-center justify-between">
        <h1 className="text-[19px] font-extrabold text-[#111827] tracking-tight">
          마이 인하공전
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToast('새로운 매너 평가 알림이 없어요.')}
            aria-label="알림"
            className="w-10 h-10 rounded-full bg-[#F3F5FA] hover:bg-[#E7EBF5] flex items-center justify-center text-[#1E293B] cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer('settings')}
            aria-label="설정"
            className="w-10 h-10 rounded-full bg-[#F3F5FA] hover:bg-[#E7EBF5] flex items-center justify-center text-[#1E293B] cursor-pointer"
          >
            <Settings className="w-[18px] h-[18px]" />
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-3.5">
        {/* Profile Summary Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-3.5">
            <StudentAvatar name={userProfile.name} sizeClass="w-16 h-16" />
            <div className="min-w-0 flex-1">
              <h2 className="text-[20px] font-extrabold text-[#111827] leading-tight">
                {userProfile.name}
              </h2>
              <div className="inline-flex items-start gap-1.5 bg-[#EEF0FF] text-[#4338CA] text-[12px] font-bold px-3 py-1.5 rounded-2xl mt-2 leading-snug">
                <BadgeCheck className="w-4 h-4 text-[#4C47E8] fill-[#4C47E8] text-white shrink-0 mt-0.5" />
                <span>{userProfile.dept} · @itc.ac.kr 재학생 인증</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#EAEDF5] mt-4 pt-4 border-t border-[#F1F3F8] text-center">
            <div>
              <p className="text-[17px] font-extrabold text-[#111827] tabular-nums">
                {userProfile.tradesCount}회
              </p>
              <p className="text-[12px] font-medium text-[#64748B] mt-0.5">거래 완료</p>
            </div>
            <div>
              <p className="text-[17px] font-extrabold text-[#111827] tabular-nums">
                {userProfile.responseRate}%
              </p>
              <p className="text-[12px] font-medium text-[#64748B] mt-0.5">응답률</p>
            </div>
            <div>
              <p className="text-[17px] font-extrabold text-[#111827] tabular-nums">
                {userProfile.avgResponseMin}분
              </p>
              <p className="text-[12px] font-medium text-[#64748B] mt-0.5">평균응답</p>
            </div>
          </div>
        </section>

        {/* Campus Manner GPA Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[15.5px] font-extrabold text-[#111827]">
              나의 캠퍼스 매너학점
            </h3>
            <span className="bg-[#FFF0EB] text-[#D94A22] text-[12px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
              캠퍼스 상위 5%
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-2.5">
            <span className="text-[36px] font-extrabold text-[#4C47E8] leading-none tabular-nums">
              {userProfile.mannerGpa.toFixed(1)}
            </span>
            <span className="text-[14.5px] font-bold text-[#64748B] tabular-nums">
              / 4.5 (A+ 우수 학우)
            </span>
          </div>

          {/* Gradient Manner GPA Gauge Bar */}
          <div className="w-full h-2.5 rounded-full bg-[#EEF1F7] overflow-hidden mt-3.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4C47E8] via-[#7B52D3] to-[#FA5A2E] transition-all duration-500"
              style={{ width: `${gpaPercentage}%` }}
            />
          </div>

          {/* Manner Badges */}
          <div className="flex flex-wrap gap-2 mt-3.5">
            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4338CA] text-[12px] font-bold px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5 text-[#4C47E8]" />
              공강 칼약속
            </span>
            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4338CA] text-[12px] font-bold px-3 py-1.5 rounded-full">
              <BookOpen className="w-3.5 h-3.5 text-[#4C47E8]" />
              전공책 상태 최상
            </span>
            <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4338CA] text-[12px] font-bold px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4C47E8]" />
              안전구역 100% 준수
            </span>
          </div>
        </section>

        {/* Peer Manner Reviews Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <h3 className="text-[15.5px] font-extrabold text-[#111827] mb-2">
            학우들이 남긴 매너 평가
          </h3>
          <div className="divide-y divide-[#F1F3F8]">
            {MANNER_REVIEWS.map((review) => (
              <div
                key={review.text}
                className="py-3 first:pt-2 last:pb-1 flex items-center justify-between gap-3"
              >
                <span className="text-[13.5px] font-medium text-[#1E293B]">
                  {review.text}
                </span>
                <span className="bg-[#EEF0FF] text-[#4C47E8] text-[12px] font-extrabold px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                  ×{review.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Action Menu List Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] divide-y divide-[#F1F3F8] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <MenuRow
            icon={<Tag className="w-[18px] h-[18px] text-[#4C47E8]" />}
            label={`내 판매내역 (${salesCount})`}
            onClick={() => setActiveDrawer('sales')}
          />
          <MenuRow
            icon={<ShoppingBag className="w-[18px] h-[18px] text-[#4C47E8]" />}
            label="구매내역 (12)"
            onClick={() => setActiveDrawer('purchases')}
          />
          <MenuRow
            icon={<Heart className="w-[18px] h-[18px] text-[#FA5A2E] fill-[#FA5A2E]" />}
            label={`찜한 상품 (${likesCount})`}
            onClick={() => setActiveDrawer('likes')}
          />
          <MenuRow
            icon={<Calendar className="w-[18px] h-[18px] text-[#4C47E8]" />}
            label="내 공강 시간표 연동 관리"
            onClick={() => setActiveDrawer('timetable')}
          />
          <MenuRow
            icon={<Wallet className="w-[18px] h-[18px] text-[#4C47E8]" />}
            label="에스크로 안전결제 정산 계좌"
            onClick={() => setActiveDrawer('escrow')}
          />
        </section>
      </div>

      {/* Interactive Bottom Drawer for Menu Items */}
      {activeDrawer && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px]"
          onClick={() => setActiveDrawer(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] max-h-[78vh] bg-white rounded-t-3xl flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="pt-3 pb-2 px-5 border-b border-[#F1F3F8]">
              <div className="w-10 h-1.5 rounded-full bg-[#DCE1EE] mx-auto mb-3" />
              <div className="flex items-center justify-between">
                <h3 className="text-[16.5px] font-extrabold text-[#111827]">
                  {activeDrawer === 'sales' && `내 판매내역 (${mySalesListings.length}건 등록됨)`}
                  {activeDrawer === 'purchases' && '캠퍼스 구매내역'}
                  {activeDrawer === 'likes' && `찜한 상품 (${likedListings.length})`}
                  {activeDrawer === 'timetable' && '내 공강 시간표 연동 관리'}
                  {activeDrawer === 'escrow' && '에스크로 안전결제 정산 계좌'}
                  {activeDrawer === 'settings' && '계정 및 재학생 인증 설정'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  className="w-8 h-8 rounded-full bg-[#F3F5FA] flex items-center justify-center text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              {activeDrawer === 'sales' && (
                <>
                  {mySalesListings.length === 0 ? (
                    <p className="text-[13.5px] text-[#64748B] text-center py-6">
                      하단 중앙 + 버튼으로 첫 캠퍼스 매물을 등록해 보세요!
                    </p>
                  ) : (
                    mySalesListings.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveDrawer(null);
                          onSelectListing(item);
                        }}
                        className="w-full text-left bg-[#F8F9FC] hover:bg-[#F1F3FA] border border-[#EAEDF5] rounded-2xl p-3 flex items-center gap-3 cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0">
                          <ProductVisual listing={item} className="w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-bold text-[#111827] truncate">
                            {item.title}
                          </p>
                          <p className="text-[14px] font-extrabold text-[#4C47E8] mt-1 tabular-nums">
                            {formatKrw(item.price_krw)}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold bg-[#EEF0FF] text-[#4C47E8] px-2.5 py-1 rounded-full shrink-0">
                          판매중
                        </span>
                      </button>
                    ))
                  )}
                </>
              )}

              {activeDrawer === 'purchases' && (
                <div className="space-y-2.5">
                  {PURCHASE_HISTORY.map((buy) => (
                    <div
                      key={buy.id}
                      className="bg-[#F8F9FC] border border-[#EAEDF5] rounded-2xl p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold text-[#111827] truncate">
                          {buy.title}
                        </p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">
                          {buy.seller} · {buy.zone}
                        </p>
                        <p className="text-[14px] font-extrabold text-[#111827] mt-1 tabular-nums">
                          {formatKrw(buy.price_krw)}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full shrink-0">
                        {buy.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeDrawer === 'likes' && (
                <>
                  {likedListings.length === 0 ? (
                    <p className="text-[13.5px] text-[#64748B] text-center py-6">
                      아직 찜한 상품이 없어요. 마음에 드는 매물에 하트를 눌러 보세요!
                    </p>
                  ) : (
                    likedListings.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveDrawer(null);
                          onSelectListing(item);
                        }}
                        className="w-full text-left bg-[#F8F9FC] hover:bg-[#F1F3FA] border border-[#EAEDF5] rounded-2xl p-3 flex items-center gap-3 cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0">
                          <ProductVisual listing={item} className="w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-bold text-[#111827] truncate">
                            {item.title}
                          </p>
                          <p className="text-[12px] text-[#64748B] mt-0.5">
                            {item.campus_zone} · ♥ {item.likes_count}
                          </p>
                          <p className="text-[14px] font-extrabold text-[#111827] mt-0.5 tabular-nums">
                            {formatKrw(item.price_krw)}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                      </button>
                    ))
                  )}
                </>
              )}

              {activeDrawer === 'timetable' && (
                <div className="space-y-2.5">
                  <p className="text-[12.5px] text-[#64748B]">
                    연동된 공강 시간은 1:1 채팅에서 상대 학우와 겹치는 거래 시간을 자동 추천하는 데 사용돼요.
                  </p>
                  {TIMETABLE_OPTIONS.map((slot) => {
                    const active = userProfile.freeTimes.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => toggleFreeTimeSlot(slot)}
                        className={`w-full px-4 py-3 rounded-xl border flex items-center justify-between text-[13.5px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EEF0FF] border-[#4C47E8] text-[#4C47E8]'
                            : 'bg-[#F8F9FC] border-[#E5E8F0] text-[#475569]'
                        }`}
                      >
                        <span>{slot}</span>
                        {active && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeDrawer === 'escrow' && (
                <div className="space-y-3">
                  <div className="bg-[#EEF0FF] border border-[#DCE1FF] rounded-2xl p-4">
                    <p className="text-[12px] font-bold text-[#4338CA]">정산 예정 에스크로 잔액</p>
                    <p className="text-[26px] font-extrabold text-[#111827] mt-1 tabular-nums">
                      52,000원
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-1">
                      신한은행 · 110-***-482910 (이지은 본인 명의 인증)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDrawer(null);
                      onToast('에스크로 정산 계좌가 정상 인증된 상태입니다.');
                    }}
                    className="w-full h-12 rounded-xl bg-[#4C47E8] text-white font-bold text-[14px] cursor-pointer"
                  >
                    계좌 인증 상태 확인 완료
                  </button>
                </div>
              )}

              {activeDrawer === 'settings' && (
                <div className="space-y-3">
                  <div className="bg-[#F8F9FC] border border-[#EAEDF5] rounded-2xl p-4 text-[13px] space-y-1.5">
                    <p className="font-extrabold text-[#111827]">
                      {userProfile.name} ({userProfile.dept})
                    </p>
                    <p className="text-[#64748B]">인증 이메일: {userProfile.email}</p>
                    <p className="text-[#4C47E8] font-bold">
                      인하공전 재학생 인증 완료 상태
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDrawer(null);
                      onRevisitOnboarding();
                    }}
                    className="w-full h-12 rounded-xl border border-[#DCE1EE] bg-white hover:bg-[#F8F9FC] text-[#1E293B] font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-[#64748B]" />
                    <span>온보딩 재학생 인증 화면 다시 보기</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MenuRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}> = ({ icon, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full px-4 py-4 flex items-center justify-between hover:bg-[#F8F9FC] active:bg-[#F1F3FA] transition-colors cursor-pointer"
  >
    <div className="flex items-center gap-3">
      <span className="shrink-0">{icon}</span>
      <span className="text-[14.5px] font-bold text-[#111827]">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
  </button>
);
