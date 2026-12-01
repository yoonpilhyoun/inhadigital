import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Lightbulb,
  Loader2,
  X,
} from 'lucide-react';
import type {
  CampusZoneName,
  ConditionType,
  Listing,
  NewListingPayload,
  UserProfile,
} from '../types';
import {
  CAMPUS_ZONE_NAMES,
  ENROLL_CATEGORIES,
  RECOMMENDED_PRICE_BY_CATEGORY,
} from '../data/seedData';
import { compressImageToBase64, createListing } from '../lib/supabase';

const DRAFT_STORAGE_KEY = 'inhatc_market_enroll_draft_v1';

interface EnrollScreenProps {
  userProfile: UserProfile;
  onClose: () => void;
  onCreated: (listing: Listing, persistedToDb: boolean) => void;
  onToast: (message: string) => void;
}

const CONDITIONS: ConditionType[] = ['새 상품급', '깔끔한 필기', '사용감 있음'];
const FREE_TIME_OPTIONS = ['점심 12~13시', '오후 공강 14~16시', '수업 직후 17시~'];

export const EnrollScreen: React.FC<EnrollScreenProps> = ({
  userProfile,
  onClose,
  onCreated,
  onToast,
}) => {
  const [photos, setPhotos] = useState<string[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('전공서적');
  const [condition, setCondition] = useState<ConditionType>('깔끔한 필기');
  const [description, setDescription] = useState('');
  const [priceInput, setPriceInput] = useState('14000');
  const [escrowEnabled, setEscrowEnabled] = useState(true);
  const [selectedZones, setSelectedZones] = useState<CampusZoneName[]>([
    '7호관/종합관 앞',
    '도서관 앞',
  ]);
  const [selectedFreeTime, setSelectedFreeTime] = useState<string>('점심 12~13시');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Restore draft if previously saved
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (parsed.title) setTitle(parsed.title);
      if (parsed.category) setCategory(parsed.category);
      if (parsed.condition) setCondition(parsed.condition);
      if (parsed.description) setDescription(parsed.description);
      if (parsed.priceInput) setPriceInput(parsed.priceInput);
      if (Array.isArray(parsed.selectedZones) && parsed.selectedZones.length > 0) {
        setSelectedZones(parsed.selectedZones);
      }
      if (parsed.selectedFreeTime) setSelectedFreeTime(parsed.selectedFreeTime);
    } catch {
      // Ignore corrupt draft
    }
  }, []);

  const recommendedPrices =
    RECOMMENDED_PRICE_BY_CATEGORY[category] ?? [12000, 14000, 16000];

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const remaining = Math.max(0, 10 - photos.length);
    if (remaining === 0) {
      onToast('사진은 최대 10장까지 등록할 수 있어요.');
      e.target.value = '';
      return;
    }

    const filesToProcess = Array.from(fileList).slice(0, remaining);
    setCompressing(true);

    try {
      const compressedList: string[] = [];
      for (const file of filesToProcess) {
        // Compress with HTML5 <canvas> max width 800px, JPEG quality 0.7 -> Base64 Data URL
        const base64 = await compressImageToBase64(file, 800, 0.7);
        compressedList.push(base64);
      }
      setPhotos((prev) => [...prev, ...compressedList].slice(0, 10));
      onToast(`사진 ${compressedList.length}장이 자동 최적화되어 첨부되었어요.`);
    } catch {
      onToast('일부 사진을 처리하지 못했어요. JPG/PNG 이미지를 선택해 주세요.');
    } finally {
      setCompressing(false);
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const promoteToPrimary = (index: number) => {
    if (index === 0) return;
    setPhotos((prev) => {
      const picked = prev[index];
      return [picked, ...prev.filter((_, i) => i !== index)];
    });
    onToast('대표 사진이 변경되었어요.');
  };

  const toggleZone = (zone: CampusZoneName) => {
    setSelectedZones((prev) => {
      if (prev.includes(zone)) {
        if (prev.length === 1) return prev; // Keep at least one selected
        return prev.filter((z) => z !== zone);
      }
      return [...prev, zone];
    });
  };

  const handlePriceInputChange = (raw: string) => {
    const numericOnly = raw.replace(/[^0-9]/g, '');
    setPriceInput(numericOnly);
    setErrorMsg(null);
  };

  const formattedPriceDisplay = priceInput
    ? Number(priceInput).toLocaleString('ko-KR')
    : '';

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          title,
          category,
          condition,
          description,
          priceInput,
          selectedZones,
          selectedFreeTime,
        })
      );
      onToast('작성 중인 내용이 임시저장되었어요.');
    } catch {
      onToast('임시저장에 실패했어요.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const numericPrice = Number(priceInput.replace(/[^0-9]/g, ''));

    if (!trimmedTitle) {
      setErrorMsg('상품 제목을 입력해 주세요.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMsg('판매 가격을 숫자로 입력해 주세요.');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    const deptYearMatch = userProfile.dept.match(/\d{2}학번/);
    const badge = escrowEnabled
      ? '안전결제'
      : deptYearMatch
        ? `인증 ${deptYearMatch[0]}`
        : '인증 학우';

    const payload: NewListingPayload = {
      title: trimmedTitle,
      price_krw: numericPrice,
      category,
      condition,
      description:
        description.trim() ||
        `${condition} 상태의 ${category}입니다. ${selectedZones.join(', ')}에서 ${selectedFreeTime}에 직거래 가능합니다!`,
      seller_name: userProfile.name,
      seller_dept: userProfile.dept,
      campus_zone: selectedZones.join(', '),
      free_time: selectedFreeTime,
      escrow_enabled: escrowEnabled,
      urgency_badge: badge,
      likes_count: 0,
      image_url: photos.length > 0 ? photos[0] : null,
      created_at: new Date().toISOString(),
    };

    try {
      const { listing, persistedToDb } = await createListing(payload);
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore
      }
      onCreated(listing, persistedToDb);
    } catch {
      setErrorMsg('상품 등록 중 오류가 발생했어요. 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FC] pb-8">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAEDF5] px-4 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="w-9 h-9 rounded-full bg-[#F3F5FA] hover:bg-[#E7EBF5] flex items-center justify-center text-[#111827] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h1 className="text-[16px] font-extrabold text-[#111827]">내 물건 팔기</h1>
        <button
          type="button"
          onClick={handleSaveDraft}
          className="text-[13.5px] font-semibold text-[#64748B] hover:text-[#4C47E8] cursor-pointer px-1"
        >
          임시저장
        </button>
      </header>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="px-4 pt-3.5 space-y-3.5">
        {/* Helpful Tip Banner */}
        <div className="bg-[#EEF0FF] border border-[#E0E4FF] rounded-2xl p-3.5 flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#4C47E8] text-white flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" />
          </span>
          <p className="text-[12.5px] text-[#3730A3] leading-relaxed font-medium">
            필기 있는 전공책·실습 장비도 잘 팔려요! 인하공전 학우{' '}
            <strong className="font-extrabold">84%</strong>가 가성비 중고 교재를 찾고 있으며 평균{' '}
            <strong className="font-extrabold">3시간</strong> 내 거래돼요.
          </p>
        </div>

        {/* Photo Upload Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[14.5px] font-extrabold text-[#111827]">상품 사진</h2>
            <span className="text-[12px] font-medium text-[#94A3B8]">최대 10장</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoChange}
            className="hidden"
          />

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {/* Camera / Gallery Trigger Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={compressing}
              className="w-[86px] h-[86px] rounded-xl border-2 border-dashed border-[#A5B4FC] bg-[#F5F7FF] hover:bg-[#ECEFFF] flex flex-col items-center justify-center gap-1 shrink-0 transition-colors cursor-pointer"
              aria-label="사진 촬영 또는 앨범에서 선택"
            >
              {compressing ? (
                <Loader2 className="w-5 h-5 text-[#4C47E8] animate-spin" />
              ) : (
                <Camera className="w-6 h-6 text-[#4C47E8]" />
              )}
              <span className="text-[12px] font-bold text-[#4C47E8] tabular-nums">
                {photos.length}/10
              </span>
            </button>

            {/* Uploaded Photos Preview Tiles */}
            {photos.map((src, idx) => (
              <div
                key={`${idx}-${src.slice(-14)}`}
                onClick={() => promoteToPrimary(idx)}
                className="relative w-[86px] h-[86px] rounded-xl overflow-hidden border border-[#DCE1EE] bg-[#F4F6FA] shrink-0 cursor-pointer group"
              >
                <img
                  src={src}
                  alt={`첨부 사진 ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={(ev) => {
                    ev.stopPropagation();
                    removePhoto(idx);
                  }}
                  aria-label={`사진 ${idx + 1} 삭제`}
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#111827]/75 hover:bg-[#111827] text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3 h-3" strokeWidth={2.5} />
                </button>
                {idx === 0 && (
                  <span className="absolute bottom-0 inset-x-0 bg-[#4C47E8]/95 text-white text-[10.5px] font-bold py-0.5 text-center">
                    대표 사진
                  </span>
                )}
              </div>
            ))}

            {/* Empty visual guide slots when fewer than 2 photos */}
            {photos.length === 0 && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="relative w-[86px] h-[86px] rounded-xl border border-[#EAEDF5] bg-[#FAFBFD] shrink-0 overflow-hidden flex flex-col items-center justify-end cursor-pointer"
                >
                  <span className="w-full bg-[#4C47E8] text-white text-[10.5px] font-bold py-1 text-center">
                    대표 사진
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-[86px] h-[86px] rounded-xl border border-[#EAEDF5] bg-[#FAFBFD] shrink-0 cursor-pointer"
                  aria-label="추가 사진 등록"
                />
              </>
            )}
          </div>

          <p className="text-[11.5px] text-[#64748B]">
            카메라 촬영 또는 앨범에서 사진을 선택하면 자동 압축(최대 800px)되어 빠르게 등록돼요.
          </p>
        </section>

        {/* Title, Category, Condition & Description Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-4">
          {/* Title */}
          <div>
            <label
              htmlFor="enroll-title"
              className="block text-[13.5px] font-extrabold text-[#111827] mb-2"
            >
              제목 <span className="text-[#FA5A2E]">*</span>
            </label>
            <input
              id="enroll-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrorMsg(null);
              }}
              placeholder="공학수학 1 전공서적 (필기 깔끔)"
              className="w-full h-12 px-3.5 rounded-xl bg-[#F8F9FC] border border-[#DDE2EE] focus:border-[#4C47E8] focus:bg-white text-[14px] font-semibold text-[#111827] placeholder:text-[#94A3B8] focus:outline-none transition-colors"
            />
          </div>

          {/* Category */}
          <div>
            <p className="text-[13.5px] font-extrabold text-[#111827] mb-2">카테고리</p>
            <div className="flex flex-wrap gap-2">
              {ENROLL_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#4C47E8] text-white shadow-xs'
                        : 'bg-[#F8F9FC] border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Condition */}
          <div>
            <p className="text-[13.5px] font-extrabold text-[#111827] mb-2">상품 상태</p>
            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map((cond) => {
                const active = condition === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#4C47E8] text-white shadow-xs'
                        : 'bg-[#F8F9FC] border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="enroll-desc"
              className="block text-[13.5px] font-extrabold text-[#111827] mb-2"
            >
              자세한 설명
            </label>
            <textarea
              id="enroll-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="필기 여부, 사용 기간, 구성품 등 학우에게 도움이 될 내용을 적어 주세요."
              className="w-full p-3.5 rounded-xl bg-[#F8F9FC] border border-[#DDE2EE] focus:border-[#4C47E8] focus:bg-white text-[13.5px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none resize-none transition-colors"
            />
          </div>
        </section>

        {/* Price & Escrow Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-3.5">
          <div>
            <label
              htmlFor="enroll-price"
              className="block text-[13.5px] font-extrabold text-[#111827] mb-2"
            >
              판매 가격 <span className="text-[#FA5A2E]">*</span>
            </label>
            <div className="flex items-center bg-[#F8F9FC] border border-[#DDE2EE] focus-within:border-[#4C47E8] focus-within:bg-white rounded-xl px-3.5 h-12 transition-colors">
              <span className="text-[15px] font-bold text-[#64748B] mr-1.5">₩</span>
              <input
                id="enroll-price"
                type="text"
                inputMode="numeric"
                value={formattedPriceDisplay}
                onChange={(e) => handlePriceInputChange(e.target.value)}
                placeholder="14,000"
                className="w-full bg-transparent text-[16px] font-extrabold text-[#111827] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
              />
              <span className="text-[14px] font-bold text-[#475569] shrink-0">원</span>
            </div>
          </div>

          {/* Recommended Price Box */}
          <div className="bg-[#F2F4FF] rounded-xl p-3 space-y-2.5">
            <p className="text-[12px] font-bold text-[#4338CA] tabular-nums">
              인하공전 {category} 추천 거래가 {recommendedPrices[0].toLocaleString()}원 ~{' '}
              {recommendedPrices[2].toLocaleString()}원
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {recommendedPrices.map((val) => {
                const isPicked = Number(priceInput) === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setPriceInput(String(val));
                      setErrorMsg(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold tabular-nums transition-all cursor-pointer ${
                      isPicked
                        ? 'bg-white border-2 border-[#4C47E8] text-[#4C47E8] shadow-xs'
                        : 'bg-white border border-[#DCE1EE] text-[#334155] hover:border-[#A5B4FC]'
                    }`}
                  >
                    {val.toLocaleString()}원
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escrow Toggle Row */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-[14.5px] font-extrabold text-[#111827]">
                에스크로 안전결제 받기
              </p>
              <p className="text-[12px] font-semibold text-[#4C47E8] mt-0.5">
                거래 성사율 2.1배 상승
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={escrowEnabled}
              onClick={() => setEscrowEnabled((prev) => !prev)}
              className={`relative w-[52px] h-[30px] rounded-full transition-colors cursor-pointer ${
                escrowEnabled ? 'bg-[#4C47E8]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`absolute top-[3px] left-[3px] w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                  escrowEnabled ? 'translate-x-[22px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Safety Zone Multi-select & Free Time Card */}
        <section className="bg-white rounded-2xl border border-[#EAEDF5] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-4">
          <div>
            <p className="text-[13.5px] font-extrabold text-[#111827] mb-2.5">
              희망 안전거래 구역 (복수 선택)
            </p>
            <div className="flex flex-wrap gap-2">
              {CAMPUS_ZONE_NAMES.map((zone) => {
                const selected = selectedZones.includes(zone);
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => toggleZone(zone)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#4C47E8] text-white shadow-xs'
                        : 'bg-[#F8F9FC] border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{zone}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[13.5px] font-extrabold text-[#111827] mb-2.5">
              거래 가능 공강 시간
            </p>
            <div className="flex flex-wrap gap-2">
              {FREE_TIME_OPTIONS.map((slot) => {
                const active = selectedFreeTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedFreeTime(slot)}
                    className={`px-3.5 py-2 rounded-full text-[12.5px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#EEF0FF] border border-[#4C47E8] text-[#4C47E8]'
                        : 'bg-[#F8F9FC] border border-[#E5E8F0] text-[#475569] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Inline Validation Error */}
        {errorMsg && (
          <div className="flex items-center gap-2 bg-[#FFF1EE] border border-[#FECACA] text-[#C8431D] text-[13px] font-bold px-3.5 py-3 rounded-xl">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Orange Primary Submit Button */}
        <button
          type="submit"
          disabled={submitting || compressing}
          className="w-full h-[54px] rounded-2xl bg-[#FA5A2E] hover:bg-[#E84C22] disabled:opacity-60 active:scale-[0.99] text-white font-extrabold text-[15.5px] flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(250,90,46,0.32)] transition-all cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>캠퍼스 마켓에 등록 중...</span>
            </>
          ) : (
            <span>캠퍼스 마켓에 등록하기</span>
          )}
        </button>
      </form>
    </div>
  );
};
