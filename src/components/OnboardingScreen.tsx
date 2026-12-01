import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Store,
  Upload,
} from 'lucide-react';
import { OnboardingCampusIllustration } from './Illustrations';
import { compressImageToBase64 } from '../lib/supabase';

interface OnboardingScreenProps {
  onComplete: (studentId: string, method: 'webmail' | 'student_id') => void;
  onToast: (message: string) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onComplete,
  onToast,
}) => {
  const [authTab, setAuthTab] = useState<'webmail' | 'student_id'>('webmail');
  const [studentId, setStudentId] = useState('20241234');
  const [codeSent, setCodeSent] = useState(false);
  const [verifyCode, setVerifyCode] = useState('');
  const [studentCardPreview, setStudentCardPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const stepNumber =
    (authTab === 'webmail' && codeSent) || (authTab === 'student_id' && studentCardPreview)
      ? 2
      : 1;

  const handleSendCode = () => {
    const cleaned = studentId.trim();
    if (!cleaned) {
      onToast('인하공전 학번 또는 포털 아이디를 입력해 주세요.');
      return;
    }
    setCodeSent(true);
    setVerifyCode('842910');
    onToast(`${cleaned}@itc.ac.kr로 인증번호가 발송되었어요.`);
  };

  const handleStudentCardUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToBase64(file, 640, 0.72);
      setStudentCardPreview(compressed);
      onToast('모바일 학생증이 인식되었어요! (항공경영과 24학번)');
    } catch {
      onToast('이미지를 불러오지 못했어요. 다시 시도해 주세요.');
    }
  };

  const handleStart = () => {
    const idToUse = studentId.trim() || '20241234';
    onComplete(idToUse, authTab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      {/* Sticky Top Brand Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#4C47E8] text-white flex items-center justify-center shadow-sm">
              <Store className="w-5 h-5" strokeWidth={2.2} />
            </span>
            <span className="text-[18px] font-extrabold tracking-tight text-[#111827] whitespace-nowrap">
              인하공전 마켓
            </span>
          </div>
          <span className="text-[13px] font-bold text-[#4C47E8] tabular-nums">
            {stepNumber} <span className="text-[#94A3B8] font-medium">/</span> 2
          </span>
        </div>
        {/* Step Progress Bar */}
        <div className="h-[3px] w-full bg-[#E8ECF5]">
          <div
            className="h-full bg-[#4C47E8] transition-all duration-300 rounded-r-full"
            style={{ width: stepNumber === 2 ? '100%' : '50%' }}
          />
        </div>
      </header>

      {/* Main Scrollable Body */}
      <main className="flex-1 px-4 pt-4 pb-28 space-y-4">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-1.5 bg-[#EEF0FF] text-[#4338CA] text-[12px] font-bold px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4 text-[#4C47E8] shrink-0" />
          <span>외부인 0% · 인천 미추홀구 인하공전 캠퍼스 전용</span>
        </div>

        {/* Hero Campus Illustration */}
        <div className="w-full h-[182px] rounded-2xl overflow-hidden border border-[#E2E8F5] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <OnboardingCampusIllustration />
        </div>

        {/* Headline & Subtitle */}
        <div className="pt-1">
          <h1 className="text-[24px] font-extrabold text-[#111827] leading-[1.32] tracking-[-0.025em]">
            같은 캠퍼스 학우끼리, 공강 10분 만에 끝내는 안심 직거래
          </h1>
          <p className="text-[14px] text-[#64748B] leading-relaxed mt-2">
            전공서적부터 실습 기자재까지 인증된 인하공전 학우와 안전하게 거래하세요.
          </p>
        </div>

        {/* Verification Card */}
        <section className="bg-white rounded-2xl border border-[#E6EAF4] p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-4">
          {/* Segmented Tab Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F3F5FA] border border-[#EAEDF5]">
            <button
              type="button"
              onClick={() => setAuthTab('webmail')}
              className={`py-2.5 px-2 rounded-[10px] text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                authTab === 'webmail'
                  ? 'bg-[#4C47E8] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827]'
              }`}
            >
              웹메일 인증(@itc.ac.kr)
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('student_id')}
              className={`py-2.5 px-2 rounded-[10px] text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                authTab === 'student_id'
                  ? 'bg-[#4C47E8] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827]'
              }`}
            >
              모바일 학생증 인증
            </button>
          </div>

          {authTab === 'webmail' ? (
            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="student-id-input"
                  className="block text-[13px] font-bold text-[#1E293B] mb-2"
                >
                  인하공전 학번 / 포털 아이디
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center bg-[#F8F9FC] border border-[#DDE2EE] focus-within:border-[#4C47E8] focus-within:bg-white rounded-xl px-3.5 h-12 transition-colors">
                    <input
                      id="student-id-input"
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="20231234"
                      className="w-full min-w-0 bg-transparent text-[14px] font-semibold text-[#111827] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                    />
                    <span className="text-[13px] font-semibold text-[#64748B] shrink-0 pl-1">
                      @itc.ac.kr
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendCode}
                    className="h-12 px-3.5 rounded-xl bg-[#EEF0FF] hover:bg-[#E2E6FF] text-[#4C47E8] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    {codeSent ? '재발송' : '인증번호 받기'}
                  </button>
                </div>
              </div>

              {codeSent && (
                <div className="bg-[#F4F6FF] border border-[#D9DFFF] rounded-xl p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#4C47E8] shrink-0" />
                    <input
                      type="text"
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                      placeholder="6자리 인증번호"
                      className="bg-transparent text-[14px] font-bold text-[#1E293B] focus:outline-none w-28 tabular-nums"
                    />
                  </div>
                  <span className="text-[11px] font-bold text-[#4C47E8] bg-white px-2.5 py-1 rounded-full shrink-0">
                    인증 완료
                  </span>
                </div>
              )}

              {/* Switch to Student ID helper box */}
              <button
                type="button"
                onClick={() => setAuthTab('student_id')}
                className="w-full text-left bg-[#F8F9FC] hover:bg-[#F1F4FB] border border-[#E6EAF4] rounded-xl p-3.5 flex items-center gap-3 transition-colors cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#4C47E8] flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[#111827]">
                    웹메일 접속이 어렵다면?
                  </p>
                  <p className="text-[12px] text-[#64748B] leading-snug mt-0.5">
                    모바일 학생증 촬영으로 30초 간편 인증이 가능해요.
                  </p>
                </div>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleStudentCardUpload}
                className="hidden"
              />
              {studentCardPreview ? (
                <div className="relative rounded-xl overflow-hidden border border-[#C7D2FE] bg-[#F5F7FF]">
                  <img
                    src={studentCardPreview}
                    alt="업로드된 모바일 학생증 미리보기"
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-3 bg-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4C47E8]" />
                      <span className="text-[13px] font-bold text-[#111827]">
                        이지은 · 항공경영과 24학번 확인됨
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="text-[12px] font-semibold text-[#4C47E8] cursor-pointer"
                    >
                      다시 촬영
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border-2 border-dashed border-[#C7D2FE] bg-[#F6F8FF] p-5 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF0FF] text-[#4C47E8] mx-auto flex items-center justify-center">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#111827]">
                      인하공전 모바일 학생증 촬영 / 업로드
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-1">
                      헤이영 캠퍼스 앱의 모바일 학생증 캡처도 가능해요.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4C47E8] text-white text-[13px] font-bold cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      사진 선택 / 촬영
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Privacy Footnote */}
          <div className="flex items-start gap-2 pt-1 text-[12px] text-[#64748B] leading-snug">
            <Lock className="w-4 h-4 text-[#4C47E8] shrink-0 mt-0.5" />
            <span>
              재학생 확인 후 즉시 암호화되며 프로필에는 학과·학번만 표시돼요.
            </span>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Primary CTA */}
      <div className="sticky bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAEDF5] px-4 py-3.5">
        <button
          type="button"
          onClick={handleStart}
          className="w-full h-[52px] rounded-2xl bg-[#4C47E8] hover:bg-[#3F3AD8] active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(76,71,232,0.3)] transition-all cursor-pointer"
        >
          <span>1분 만에 재학생 인증하고 시작하기</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};
