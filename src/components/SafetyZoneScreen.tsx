import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';
import type { CampusZoneName, Listing } from '../types';
import { SAFETY_ZONES } from '../data/seedData';
import { formatKrw, formatRelativeTime } from '../lib/supabase';
import { CampusMapGraphic, ProductVisual } from './Illustrations';

interface SafetyZoneScreenProps {
  listings: Listing[];
  onSelectListing: (listing: Listing) => void;
}

export const SafetyZoneScreen: React.FC<SafetyZoneScreenProps> = ({
  listings,
  onSelectListing,
}) => {
  const [activeZone, setActiveZone] = useState<CampusZoneName>('7호관/종합관 앞');

  const zoneInfo =
    SAFETY_ZONES.find((z) => z.name === activeZone) ?? SAFETY_ZONES[0];

  const zoneListings = useMemo(() => {
    return listings.filter((item) => item.campus_zone.includes(activeZone));
  }, [listings, activeZone]);

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FC] pb-8">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAEDF5] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#4C47E8]" strokeWidth={2.4} />
          <h1 className="text-[17px] font-extrabold text-[#111827]">
            인하공전 CCTV 안전거래 구역
          </h1>
        </div>
        <span className="text-[11.5px] font-bold text-[#4C47E8] bg-[#EEF0FF] px-2.5 py-1 rounded-full">
          공식 4곳
        </span>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Interactive Campus Safety Map Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5">
          <CampusMapGraphic
            selectedZone={activeZone}
            onSelectZone={setActiveZone}
            heightClass="h-44"
          />

          {/* 4 Official Zone Filter Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {SAFETY_ZONES.map((z) => {
              const isSelected = z.name === activeZone;
              const count = listings.filter((l) => l.campus_zone.includes(z.name)).length;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZone(z.name)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#4C47E8] border-[#4C47E8] text-white shadow-sm'
                      : 'bg-[#F8F9FC] border-[#E5E8F0] text-[#1E293B] hover:border-[#C7D2FE]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[13px] font-extrabold truncate">{z.name}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </div>
                  <p
                    className={`text-[11.5px] mt-1 font-semibold tabular-nums ${
                      isSelected ? 'text-[#E0E7FF]' : 'text-[#64748B]'
                    }`}
                  >
                    CCTV {z.cctvCount}대 · 매물 {count}건
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Zone Detail Card */}
          <div className="bg-[#F3F5FF] border border-[#E0E4FF] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#3730A3]">
                <MapPin className="w-4 h-4 text-[#4C47E8] shrink-0" />
                <span>{zoneInfo.landmark}</span>
              </div>
              <span className="text-[11px] font-bold bg-white text-[#4C47E8] px-2 py-0.5 rounded-full shrink-0">
                {zoneInfo.badgeText}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[12px] font-medium text-[#475569]">
              <span className="inline-flex items-center gap-1">
                <Video className="w-3.5 h-3.5 text-[#4C47E8]" />
                {zoneInfo.hours}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#4C47E8]" />
                {zoneInfo.traffic}
              </span>
            </div>
          </div>
        </section>

        {/* Listings Available in Selected Zone */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15.5px] font-extrabold text-[#111827]">
              {activeZone} 직거래 가능 매물 ({zoneListings.length})
            </h2>
          </div>

          {zoneListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EAEDF5] p-6 text-center text-[13px] text-[#64748B]">
              현재 {activeZone}으로 등록된 매물이 없습니다. 다른 안전구역을 선택해 보세요.
            </div>
          ) : (
            <div className="space-y-2.5">
              {zoneListings.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onSelectListing(item)}
                  className="bg-white rounded-2xl border border-[#EAEDF5] p-3 flex items-center gap-3 shadow-xs hover:border-[#C7D2FE] cursor-pointer transition-all"
                >
                  <div className="w-[72px] h-[72px] rounded-xl bg-[#F4F6FA] overflow-hidden shrink-0">
                    <ProductVisual listing={item} className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#4C47E8]">
                      <span>{item.category}</span>
                      <span className="text-[#CBD5E1]">·</span>
                      <span className="text-[#64748B] font-medium">
                        {formatRelativeTime(item.created_at)}
                      </span>
                    </div>
                    <h3 className="text-[14px] font-bold text-[#111827] truncate mt-0.5">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[15px] font-extrabold text-[#111827] tabular-nums">
                        {formatKrw(item.price_krw)}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#64748B]">
                        {item.free_time}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
