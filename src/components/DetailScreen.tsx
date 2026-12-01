import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import type { CampusZoneName, Listing } from '../types';
import { CAMPUS_ZONE_NAMES } from '../data/seedData';
import { formatKrw } from '../lib/supabase';
import { CampusMapGraphic, ProductVisual, StudentAvatar } from './Illustrations';

interface DetailScreenProps {
  listing: Listing;
  isLiked: boolean;
  onBack: () => void;
  onToggleLike: (listing: Listing) => void;
  onOpenChat: (listing: Listing, selectedZone: CampusZoneName, reserved?: boolean) => void;
  onToast: (message: string) => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({
  listing,
  isLiked,
  onBack,
  onToggleLike,
  onOpenChat,
  onToast,
}) => {
  const initialZone: CampusZoneName =
    CAMPUS_ZONE_NAMES.find((z) => listing.campus_zone.includes(z)) ?? '7호관/종합관 앞';
  const [selectedZone, setSelectedZone] = useState<CampusZoneName>(initialZone);
  const [showReserveModal, setShowReserveModal] = useState(false);

  const viewsCount = listing.views_count ?? 48;

  const handleShare = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onToast('인하공전 마켓 상품 링크가 복사되었어요.');
  };

  const handleConfirmReservation = () => {
    setShowReserveModal(false);
    onToast(`${selectedZone} 안전구역 에스크로 예약이 완료되었어요!`);
    onOpenChat(listing, selectedZone, true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      {/* Hero Image Area */}
      <div className="relative w-full aspect-[4/3.5] bg-[#EEF1F7] overflow-hidden">
        <ProductVisual listing={listing} className="w-full h-full" />

        {/* Floating Top Navigation Buttons */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between z-10">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로가기"
            className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E8F0] shadow-sm flex items-center justify-center text-[#111827] hover:bg-white cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="공유하기"
            className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E8F0] shadow-sm flex items-center justify-center text-[#111827] hover:bg-white cursor-pointer"
          >
            <Share2 className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Bottom Image Overlay Badges */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
          <span className="bg-[#111827]/85 text-white text-[12px] font-bold px-3 py-1 rounded-full tabular-nums">
            1 / 4
          </span>
          <span className="inline-flex items-center gap-1 bg-[#FA5A2E] text-white text-[12px] font-bold px-3.5 py-1.5 rounded-full shadow-md tabular-nums">
            <Flame className="w-3.5 h-3.5 fill-white" />
            <span>
              같은 과 학우 포함 {listing.likes_count}명 찜 · 오늘 {viewsCount}명 조회
            </span>
          </span>
        </div>
      </div>

      {/* Scrollable Content Cards */}
      <div className="flex-1 px-4 pt-4 pb-28 space-y-3.5">
        {/* Seller Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-3.5 flex items-center justify-between gap-3 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-3 min-w-0">
            <StudentAvatar name={listing.seller_name} sizeClass="w-12 h-12" />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[15px] font-extrabold text-[#111827] truncate">
                  {listing.seller_name} · {listing.seller_dept.replace(/\s*\d{2}학번/, '')}
                </span>
                <BadgeCheck className="w-4 h-4 text-[#4C47E8] fill-[#4C47E8] text-white shrink-0" />
              </div>
              <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
                인하공전 웹메일 인증 학우
              </p>
            </div>
          </div>
          <span className="bg-[#EEF0FF] text-[#4C47E8] text-[11.5px] font-bold px-2.5 py-1.5 rounded-full whitespace-nowrap shrink-0 tabular-nums">
            매너학점 4.4 / 4.5 (A+)
          </span>
        </section>

        {/* Product Title, Price & Description Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
          <p className="text-[12.5px] font-semibold text-[#64748B]">
            {listing.category} · {listing.condition}
          </p>
          <h1 className="text-[20px] font-extrabold text-[#111827] leading-snug tracking-tight mt-1.5">
            {listing.title}
          </h1>

          <div className="flex items-center gap-2.5 flex-wrap mt-3">
            <span className="text-[24px] font-extrabold text-[#111827] tabular-nums">
              {formatKrw(listing.price_krw)}
            </span>
            {listing.escrow_enabled && (
              <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4C47E8] text-[12px] font-bold px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                에스크로 안전결제
              </span>
            )}
          </div>

          <p className="text-[14px] text-[#374151] leading-relaxed mt-3.5 whitespace-pre-line">
            {listing.description ||
              '인하공전 캠퍼스 공강 시간에 안전구역에서 바로 직거래 가능합니다. 채팅으로 시간 맞춰요!'}
          </p>

          {listing.free_time && (
            <div className="mt-3.5 pt-3 border-t border-[#F1F3F8] flex items-center gap-2 text-[12.5px] text-[#475569]">
              <Clock className="w-4 h-4 text-[#4C47E8] shrink-0" />
              <span className="font-semibold">거래 가능 공강:</span>
              <span className="text-[#1E293B] font-bold">{listing.free_time}</span>
            </div>
          )}
        </section>

        {/* Official Campus Safety Zone Selector Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-3">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#4C47E8]" strokeWidth={2.5} />
            <h2 className="text-[15px] font-extrabold text-[#111827]">
              인하공전 공식 안전거래 구역 선택
            </h2>
          </div>

          <CampusMapGraphic
            selectedZone={selectedZone}
            onSelectZone={setSelectedZone}
            heightClass="h-36"
          />

          <div className="flex flex-wrap gap-2 pt-0.5">
            {CAMPUS_ZONE_NAMES.map((zone) => {
              const isSelected = selectedZone === zone;
              const label = zone === '7호관/종합관 앞' ? `${zone} (추천)` : zone;
              return (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#4C47E8] text-white shadow-xs'
                      : 'bg-[#F8F9FC] border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 text-[12px] text-[#64748B] pt-0.5">
            <Video className="w-4 h-4 text-[#4C47E8] shrink-0" />
            <span>CCTV 상시 가동 · 유동인구 많은 안심 구역</span>
          </div>
        </section>

        {/* InhaTC Market Safety Guarantee Card */}
        <section className="bg-[#EEF0FF] border border-[#E0E4FF] rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[14px] font-extrabold text-[#3730A3]">
            <ShieldCheck className="w-4 h-4 text-[#4C47E8]" />
            <span>인하공전 마켓 안심 보장</span>
          </div>
          <ul className="space-y-1.5 text-[13px] font-medium text-[#1E293B]">
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#4C47E8] shrink-0" strokeWidth={2.8} />
              <span>직거래 현장 확인 후 정산(에스크로 안전결제)</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#4C47E8] shrink-0" strokeWidth={2.8} />
              <span>@itc.ac.kr 재학생 100% 실명 인증</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#4C47E8] shrink-0" strokeWidth={2.8} />
              <span>노쇼·하자 시 캠퍼스 분쟁 중재 지원</span>
            </li>
          </ul>
        </section>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="sticky bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAEDF5] px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onToggleLike(listing)}
          aria-label={isLiked ? '찜 취소' : '찜하기'}
          className={`w-[54px] h-12 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer active:scale-95 ${
            isLiked
              ? 'border-[#FFD4C7] bg-[#FFF4F0] text-[#FA5A2E]'
              : 'border-[#E5E8F0] bg-white text-[#64748B] hover:border-[#FA5A2E]/40'
          }`}
        >
          <Heart
            className="w-[18px] h-[18px]"
            fill={isLiked ? '#FA5A2E' : 'none'}
            stroke={isLiked ? '#FA5A2E' : 'currentColor'}
          />
          <span className="text-[11px] font-bold leading-none mt-1 tabular-nums">
            {listing.likes_count}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenChat(listing, selectedZone, false)}
          className="px-4 h-12 rounded-xl border border-[#DCE1EE] bg-white hover:bg-[#F8F9FC] text-[#111827] font-bold text-[14px] whitespace-nowrap cursor-pointer transition-colors"
        >
          1:1 채팅
        </button>

        <button
          type="button"
          onClick={() => setShowReserveModal(true)}
          className="flex-1 h-12 rounded-xl bg-[#FA5A2E] hover:bg-[#E84C22] active:scale-[0.99] text-white font-extrabold text-[14.5px] shadow-[0_6px_16px_rgba(250,90,46,0.3)] transition-all cursor-pointer whitespace-nowrap"
        >
          안전구역 예약·결제하기
        </button>
      </div>

      {/* Escrow Reservation Confirmation Sheet */}
      {showReserveModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px]">
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl">
            <div className="w-10 h-1.5 rounded-full bg-[#DCE1EE] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-extrabold text-[#111827]">
                안전구역 에스크로 예약 확인
              </h3>
              <button
                type="button"
                onClick={() => setShowReserveModal(false)}
                className="w-8 h-8 rounded-full bg-[#F3F5FA] flex items-center justify-center text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F8F9FC] border border-[#EAEDF5] rounded-2xl p-3.5 space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#64748B]">거래 상품</span>
                <span className="font-bold text-[#111827] truncate max-w-[220px]">
                  {listing.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">에스크로 예치 금액</span>
                <span className="font-extrabold text-[#4C47E8] tabular-nums">
                  {formatKrw(listing.price_krw)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">선택 안전구역</span>
                <span className="font-bold text-[#111827]">{selectedZone}</span>
              </div>
            </div>

            <p className="text-[12px] text-[#64748B] leading-relaxed">
              예치금은 캠퍼스 현장에서 물건을 직접 확인하고 ‘구매 확정’을 누를 때까지 안전하게 보호됩니다. 예약 후 1:1 채팅에서 공강 시간을 바로 확정해 보세요.
            </p>

            <button
              type="button"
              onClick={handleConfirmReservation}
              className="w-full h-13 rounded-2xl bg-[#FA5A2E] hover:bg-[#E84C22] text-white font-extrabold text-[15px] shadow-md cursor-pointer"
            >
              {formatKrw(listing.price_krw)} 안전결제 예약하고 채팅하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
