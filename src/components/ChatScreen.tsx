import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Calendar,
  CheckCircle2,
  MapPin,
  MoreVertical,
  Plus,
  Send,
} from 'lucide-react';
import type {
  CampusZoneName,
  ChatAppointment,
  ChatMessage,
  Listing,
} from '../types';
import { CAMPUS_ZONE_NAMES, RECOMMENDED_SLOTS } from '../data/seedData';
import { formatKrw } from '../lib/supabase';
import { ProductVisual, StudentAvatar } from './Illustrations';

interface ChatScreenProps {
  listing: Listing;
  messages: ChatMessage[];
  appointment: ChatAppointment;
  onBack: () => void;
  onSendMessage: (text: string) => void;
  onConfirmAppointment: (slotId: string, slotLabel: string, zone: CampusZoneName) => void;
  onEditAppointment: () => void;
  onChangeZone: (zone: CampusZoneName) => void;
}

const QUICK_REPLIES = [
  '지금 7호관 앞으로 출발할게요!',
  '에스크로 안전결제 예약 완료했어요',
  '혹시 교재 상태 사진 한 장만 더 볼 수 있을까요?',
];

export const ChatScreen: React.FC<ChatScreenProps> = ({
  listing,
  messages,
  appointment,
  onBack,
  onSendMessage,
  onConfirmAppointment,
  onEditAppointment,
  onChangeZone,
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState(appointment.slotId || RECOMMENDED_SLOTS[0].id);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, appointment.confirmed]);

  const currentZone: CampusZoneName =
    CAMPUS_ZONE_NAMES.find((z) => appointment.zone.includes(z)) ?? '7호관/종합관 앞';

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleaned = inputText.trim();
    if (!cleaned) return;
    onSendMessage(cleaned);
    setInputText('');
    setShowQuickReplies(false);
  };

  const handleConfirmSlot = () => {
    const picked =
      RECOMMENDED_SLOTS.find((s) => s.id === selectedSlotId) ?? RECOMMENDED_SLOTS[0];
    onConfirmAppointment(picked.id, picked.label, currentZone);
  };

  const handleEditClick = () => {
    onEditAppointment();
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const locationDescription =
    currentZone === '7호관/종합관 앞'
      ? '7호관/종합관 앞 벤치 (공식 CCTV 안전구역)'
      : `${currentZone} (공식 CCTV 안전구역)`;

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FC] min-h-0">
      {/* Top Seller Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#EAEDF5]">
        <div className="px-4 h-14 flex items-center justify-between gap-2 relative">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로가기"
              className="w-9 h-9 rounded-full bg-[#F3F5FA] hover:bg-[#E7EBF5] flex items-center justify-center text-[#111827] shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h1 className="text-[15px] font-extrabold text-[#111827] truncate">
                  {listing.seller_name} · {listing.seller_dept}
                </h1>
                <BadgeCheck className="w-4 h-4 text-[#4C47E8] fill-[#4C47E8] text-white shrink-0" />
              </div>
              <p className="text-[12px] font-bold text-[#4C47E8] leading-tight tabular-nums">
                매너학점 4.4 / 4.5
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMoreMenu((prev) => !prev)}
            aria-label="채팅 옵션"
            className="w-9 h-9 rounded-full hover:bg-[#F3F5FA] flex items-center justify-center text-[#64748B] shrink-0 cursor-pointer"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMoreMenu && (
            <div className="absolute right-4 top-13 w-48 bg-white rounded-2xl border border-[#E5E8F0] shadow-xl py-2 z-40">
              <p className="px-3.5 py-1.5 text-[11px] font-bold text-[#94A3B8]">
                거래 안전구역 변경
              </p>
              {CAMPUS_ZONE_NAMES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => {
                    onChangeZone(zone);
                    setShowMoreMenu(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-[13px] font-semibold hover:bg-[#F4F6FA] cursor-pointer ${
                    currentZone === zone ? 'text-[#4C47E8]' : 'text-[#1E293B]'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Product Summary Bar */}
        <div className="px-4 py-2.5 bg-[#FAFBFD] border-t border-[#F1F3F8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 rounded-xl border border-[#E5E8F0] bg-white overflow-hidden shrink-0">
              <ProductVisual listing={listing} className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <p className="text-[13.5px] font-extrabold text-[#111827] truncate">
                {listing.title.replace(/^\[[^\]]+\]\s*/, '')}
              </p>
              <p className="text-[12px] font-bold mt-0.5 tabular-nums flex items-center gap-1.5">
                <span className="text-[#4C47E8]">{formatKrw(listing.price_krw)}</span>
                <span className="text-[#94A3B8]">·</span>
                {appointment.confirmed ? (
                  <span className="text-[#059669] font-extrabold">약속 확정됨</span>
                ) : (
                  <span className="text-[#4C47E8]">안전결제 예약중</span>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleEditClick}
            className="px-3 py-1.5 rounded-full bg-white border border-[#DCE1EE] hover:border-[#4C47E8] text-[12px] font-bold text-[#334155] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            약속 수정
          </button>
        </div>

        {/* Confirmed Appointment Notification Banner */}
        {appointment.confirmed && (
          <div className="px-4 py-2.5 bg-[#ECFDF5] border-t border-[#A7F3D0] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
              <p className="text-[12px] font-bold text-[#065F46] truncate">
                약속 확정됨 · {appointment.slotLabel} ({currentZone})
              </p>
            </div>
            <span className="text-[10.5px] font-bold bg-[#059669] text-white px-2 py-0.5 rounded-full shrink-0">
              알림 예약
            </span>
          </div>
        )}
      </header>

      {/* Scrollable Chat Thread */}
      <div className="flex-1 px-4 py-4 space-y-3.5 overflow-y-auto">
        {/* Date Pill */}
        <div className="flex justify-center">
          <span className="px-3.5 py-1 rounded-full bg-white border border-[#E5E8F0] text-[11.5px] font-semibold text-[#64748B]">
            오늘 (화)
          </span>
        </div>

        {/* Initial 2 messages before the Free Time Card, plus subsequent messages */}
        {messages.slice(0, 2).map((msg) => (
          <MessageBubble key={msg.id} message={msg} peerName={listing.seller_name} />
        ))}

        {/* Overlapping Free Time Recommendation Card */}
        <div
          ref={cardRef}
          className={`bg-white rounded-2xl p-4 space-y-3.5 transition-all ${
            appointment.confirmed
              ? 'border-2 border-[#10B981] shadow-[0_4px_18px_rgba(16,185,129,0.12)]'
              : 'border-2 border-[#4C47E8] shadow-[0_6px_22px_rgba(76,71,232,0.1)]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar
                className={`w-4 h-4 shrink-0 ${
                  appointment.confirmed ? 'text-[#059669]' : 'text-[#4C47E8]'
                }`}
              />
              <h2 className="text-[14.5px] font-extrabold text-[#111827]">
                {appointment.confirmed
                  ? '공강 직거래 약속이 확정되었어요!'
                  : '두 학우의 겹치는 공강 시간을 찾았어요!'}
              </h2>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[12px] font-semibold text-[#64748B]">추천 공강 슬롯 선택</p>
            {RECOMMENDED_SLOTS.map((slot) => {
              const isSelected = selectedSlotId === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={appointment.confirmed}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`w-full px-4 py-3 rounded-xl text-[13.5px] flex items-center justify-between transition-all cursor-pointer disabled:cursor-default ${
                    isSelected
                      ? appointment.confirmed
                        ? 'bg-[#059669] text-white font-bold shadow-xs'
                        : 'bg-[#4C47E8] text-white font-bold shadow-xs'
                      : 'bg-[#F4F6FA] border border-[#E5E8F0] text-[#475569] font-semibold hover:border-[#C7D2FE]'
                  }`}
                >
                  <span>{slot.label}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1E293B] pt-0.5">
            <MapPin className="w-4 h-4 text-[#4C47E8] shrink-0" />
            <span>{locationDescription}</span>
          </div>

          <div className="bg-[#FFF2EC] text-[#C8431D] rounded-xl px-3 py-2.5 flex items-center gap-2 text-[12px] font-bold">
            <Bell className="w-4 h-4 shrink-0" />
            <span>약속 30분 전 푸시 알림 · 노쇼 시 매너학점 0.3점 차감</span>
          </div>

          {appointment.confirmed ? (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-12 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] font-extrabold text-[14px] flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span>약속 확정됨</span>
              </div>
              <button
                type="button"
                onClick={onEditAppointment}
                className="px-4 h-12 rounded-xl border border-[#DCE1EE] text-[13px] font-bold text-[#475569] hover:bg-[#F8F9FC] cursor-pointer"
              >
                변경
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleConfirmSlot}
              className="w-full h-12 rounded-xl bg-[#FA5A2E] hover:bg-[#E84C22] active:scale-[0.99] text-white font-extrabold text-[14.5px] shadow-[0_6px_16px_rgba(250,90,46,0.28)] transition-all cursor-pointer"
            >
              이 시간·장소로 약속 확정하기
            </button>
          )}
        </div>

        {/* Subsequent Live Chat Messages */}
        {messages.slice(2).map((msg) => (
          <MessageBubble key={msg.id} message={msg} peerName={listing.seller_name} />
        ))}

        <div ref={bottomRef} />
      </div>

      {/* Quick Reply Chips Tray */}
      {showQuickReplies && (
        <div className="px-4 py-2 bg-white border-t border-[#EAEDF5] flex gap-2 overflow-x-auto no-scrollbar">
          {QUICK_REPLIES.map((phrase) => (
            <button
              key={phrase}
              type="button"
              onClick={() => {
                onSendMessage(phrase);
                setShowQuickReplies(false);
              }}
              className="px-3 py-1.5 rounded-full bg-[#EEF0FF] text-[#4C47E8] text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#E0E4FF]"
            >
              {phrase}
            </button>
          ))}
        </div>
      )}

      {/* Sticky Message Input Bar */}
      <form
        onSubmit={handleSend}
        className="sticky bottom-[65px] z-30 bg-white border-t border-[#EAEDF5] px-3.5 py-2.5 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setShowQuickReplies((prev) => !prev)}
          aria-label="자주 쓰는 문구"
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            showQuickReplies
              ? 'bg-[#4C47E8] text-white'
              : 'bg-[#EEF0FF] text-[#4C47E8] hover:bg-[#E0E4FF]'
          }`}
        >
          <Plus className={`w-5 h-5 transition-transform ${showQuickReplies ? 'rotate-45' : ''}`} />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="메시지를 입력하세요"
          className="flex-1 h-10 px-4 rounded-full bg-[#F4F6FA] border border-[#E2E6F0] focus:border-[#4C47E8] focus:bg-white text-[13.5px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none transition-colors"
        />

        <button
          type="submit"
          aria-label="메시지 전송"
          className="w-10 h-10 rounded-full bg-[#4C47E8] hover:bg-[#3F3AD8] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 -ml-0.5" />
        </button>
      </form>
    </div>
  );
};

const MessageBubble: React.FC<{ message: ChatMessage; peerName: string }> = ({
  message,
  peerName,
}) => {
  if (message.sender === 'system') {
    return (
      <div className="flex justify-center py-1">
        <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[12px] font-bold px-3.5 py-1.5 rounded-full">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
          {message.text}
        </span>
      </div>
    );
  }

  if (message.sender === 'peer') {
    return (
      <div className="flex items-end gap-2">
        <StudentAvatar name={peerName} sizeClass="w-8 h-8" />
        <div className="max-w-[70%] bg-white border border-[#E5E8F0] rounded-2xl rounded-bl-md px-3.5 py-2.5 text-[13.5px] text-[#111827] leading-relaxed shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
          {message.text}
        </div>
        <span className="text-[11px] font-medium text-[#94A3B8] tabular-nums shrink-0">
          {message.time}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-end justify-end gap-2">
      <span className="text-[11px] font-medium text-[#94A3B8] tabular-nums shrink-0">
        {message.time}
      </span>
      <div className="max-w-[74%] bg-[#4C47E8] text-white rounded-2xl rounded-br-md px-3.5 py-2.5 text-[13.5px] font-medium leading-relaxed shadow-[0_2px_8px_rgba(76,71,232,0.22)]">
        {message.text}
      </div>
    </div>
  );
};
