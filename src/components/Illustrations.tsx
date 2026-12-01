import React, { useState } from 'react';
import type { CampusZoneName, Listing } from '../types';
import { SAFETY_ZONES } from '../data/seedData';

export const OnboardingCampusIllustration: React.FC = () => (
  <svg
    viewBox="0 0 380 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full object-cover"
    role="img"
    aria-label="인하공전 캠퍼스에서 전공서적을 직거래하는 두 학우 일러스트"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5F7FF" />
        <stop offset="100%" stopColor="#E9EEFA" />
      </linearGradient>
      <linearGradient id="paveGrad" x1="0" y1="128" x2="0" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DFE5F2" />
        <stop offset="100%" stopColor="#CFD8EA" />
      </linearGradient>
    </defs>

    {/* Sky */}
    <rect width="380" height="180" fill="url(#skyGrad)" />

    {/* Distant Campus Buildings */}
    <g opacity="0.88">
      {/* Left modern campus hall */}
      <path d="M0 44L56 58V132H0V44Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
      <rect x="6" y="64" width="32" height="16" rx="2" fill="#E2E8F0" />
      <rect x="6" y="88" width="24" height="36" fill="#CBD5E1" />
      <path d="M0 48L24 54V66L0 61V48Z" fill="#FA5A2E" />
      <rect x="20" y="34" width="12" height="15" rx="1" fill="#FA5A2E" opacity="0.85" />

      {/* Center distant building */}
      <rect x="112" y="66" width="120" height="66" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
      <rect x="122" y="76" width="16" height="10" rx="1" fill="#EEF2FF" />
      <rect x="146" y="76" width="16" height="10" rx="1" fill="#EEF2FF" />
      <rect x="170" y="76" width="16" height="10" rx="1" fill="#EEF2FF" />
      <rect x="194" y="76" width="16" height="10" rx="1" fill="#EEF2FF" />
      <rect x="122" y="94" width="16" height="10" rx="1" fill="#E0E7FF" />
      <rect x="146" y="94" width="16" height="10" rx="1" fill="#E0E7FF" />

      {/* Right modern glass hall */}
      <path d="M312 46L380 28V132H312V46Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
      <rect x="322" y="54" width="22" height="36" rx="2" fill="#4C47E8" opacity="0.2" />
      <rect x="326" y="58" width="14" height="12" rx="1" fill="#4C47E8" opacity="0.7" />
      <rect x="348" y="50" width="22" height="40" rx="2" fill="#E2E8F0" />
      <rect x="324" y="50" width="8" height="6" fill="#FA5A2E" />
    </g>

    {/* Trees */}
    <g>
      <ellipse cx="76" cy="90" rx="16" ry="26" fill="#E6ECFA" stroke="#94A3B8" strokeWidth="1" />
      <line x1="76" y1="82" x2="76" y2="132" stroke="#94A3B8" strokeWidth="1.4" />
      <ellipse cx="96" cy="100" rx="13" ry="20" fill="#EDF2FD" stroke="#94A3B8" strokeWidth="1" />
      <line x1="96" y1="95" x2="96" y2="132" stroke="#94A3B8" strokeWidth="1.2" />
      <ellipse cx="352" cy="84" rx="20" ry="30" fill="#DDE6F8" stroke="#64748B" strokeWidth="1.2" />
      <line x1="352" y1="76" x2="352" y2="136" stroke="#64748B" strokeWidth="1.6" />
    </g>

    {/* Ground walkway */}
    <rect y="130" width="380" height="50" fill="url(#paveGrad)" />
    <line x1="0" y1="130" x2="380" y2="130" stroke="#CBD5E1" strokeWidth="1" />
    <line x1="20" y1="146" x2="360" y2="146" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
    <line x1="0" y1="164" x2="380" y2="164" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />

    {/* Background walking students */}
    <g opacity="0.75">
      <circle cx="92" cy="106" r="4.5" fill="#1E293B" />
      <rect x="88" y="111" width="8" height="14" rx="3" fill="#4C47E8" />
      <line x1="90" y1="125" x2="87" y2="138" stroke="#334155" strokeWidth="2" />
      <line x1="94" y1="125" x2="97" y2="138" stroke="#334155" strokeWidth="2" />

      <circle cx="282" cy="96" r="5" fill="#1E293B" />
      <rect x="277" y="102" width="11" height="17" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
      <rect x="275" y="104" width="5" height="11" rx="2" fill="#334155" />
      <line x1="280" y1="119" x2="275" y2="136" stroke="#1E293B" strokeWidth="2.2" />
      <line x1="285" y1="119" x2="290" y2="136" stroke="#1E293B" strokeWidth="2.2" />
    </g>

    {/* Left Bush & Planter */}
    <path d="M0 140H52V176H0V140Z" fill="#EDF1FA" stroke="#475569" strokeWidth="1.2" />
    <circle cx="14" cy="130" r="14" fill="#64748B" />
    <circle cx="30" cy="134" r="11" fill="#475569" />

    {/* Right Campus Bench */}
    <g>
      <path d="M304 134L368 134L374 146H310L304 134Z" fill="#FA5A2E" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="308" y="146" width="60" height="8" fill="#1E293B" />
      <rect x="312" y="154" width="5" height="14" fill="#334155" />
      <rect x="358" y="154" width="5" height="14" fill="#334155" />
    </g>

    {/* Student 1 (Left — Indigo Hoodie) */}
    <g>
      {/* Backpack */}
      <rect x="116" y="72" width="18" height="32" rx="6" fill="#2E358F" stroke="#1E293B" strokeWidth="1.4" />
      {/* Legs */}
      <rect x="132" y="114" width="12" height="54" rx="4" fill="#D8C9B8" stroke="#1E293B" strokeWidth="1.4" />
      <rect x="145" y="114" width="12" height="54" rx="4" fill="#CEBFA8" stroke="#1E293B" strokeWidth="1.4" />
      {/* Shoes */}
      <rect x="131" y="164" width="16" height="8" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="145" y="164" width="16" height="8" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      {/* Hoodie Torso */}
      <path
        d="M126 68C126 60 132 56 144 56C156 56 161 62 162 72L161 116H126V68Z"
        fill="#4C47E8"
        stroke="#1E293B"
        strokeWidth="1.5"
      />
      {/* Arm holding textbook */}
      <path
        d="M150 76L176 88L172 97L146 88Z"
        fill="#4C47E8"
        stroke="#1E293B"
        strokeWidth="1.4"
      />
      {/* Hand */}
      <circle cx="177" cy="92" r="4.5" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.2" />
      {/* Head */}
      <circle cx="145" cy="40" r="13.5" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.4" />
      {/* Hair */}
      <path
        d="M131 39C131 28 140 23 150 25C157 27 160 32 159 38C155 34 148 33 142 35C137 36 135 40 132 42Z"
        fill="#1E293B"
      />
      {/* Smile */}
      <circle cx="144" cy="41" r="1.2" fill="#1E293B" />
      <circle cx="151" cy="41" r="1.2" fill="#1E293B" />
      <path d="M145 46C147 48 150 48 152 46" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
    </g>

    {/* Textbook being exchanged in center */}
    <g transform="rotate(-10 189 83)">
      <rect x="176" y="66" width="26" height="34" rx="2.5" fill="#4C47E8" stroke="#1E293B" strokeWidth="1.5" />
      <rect x="179" y="70" width="20" height="26" rx="1.5" fill="#6366F1" />
      <rect x="182" y="75" width="14" height="3.5" rx="1" fill="#FFFFFF" />
      <rect x="182" y="81" width="10" height="2.5" rx="1" fill="#E0E7FF" />
      <rect x="181" y="88" width="16" height="5" rx="1" fill="#FA5A2E" />
      {/* Pages edge */}
      <path d="M202 68L206 70V100L202 100V68Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
    </g>

    {/* Student 2 (Right — Orange Cardigan) */}
    <g>
      {/* Legs */}
      <rect x="224" y="128" width="9" height="40" rx="3" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="238" y="128" width="9" height="40" rx="3" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.3" />
      {/* Socks & Shoes */}
      <rect x="223" y="158" width="11" height="10" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="237" y="158" width="11" height="10" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
      {/* Navy Skirt */}
      <path d="M220 106H252L257 132H215L220 106Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.4" />
      {/* Backpack */}
      <rect x="249" y="72" width="14" height="28" rx="5" fill="#FA5A2E" stroke="#1E293B" strokeWidth="1.4" />
      {/* Cardigan & Shirt */}
      <path
        d="M220 68C220 61 226 57 236 57C246 57 252 62 252 70V108H220V68Z"
        fill="#FA5A2E"
        stroke="#1E293B"
        strokeWidth="1.5"
      />
      <rect x="231" y="61" width="10" height="45" fill="#FFFFFF" />
      {/* Arm receiving textbook */}
      <path
        d="M226 74L202 88L206 96L230 86Z"
        fill="#FA5A2E"
        stroke="#1E293B"
        strokeWidth="1.4"
      />
      <circle cx="201" cy="91" r="4.5" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.2" />
      {/* Head & Bob Hair */}
      <path
        d="M222 44C222 30 230 25 239 25C249 25 255 32 255 46C255 54 252 58 248 59H224C221 56 222 50 222 44Z"
        fill="#1E293B"
      />
      <circle cx="236" cy="43" r="12" fill="#FBD5C0" stroke="#1E293B" strokeWidth="1.3" />
      <path d="M224 40C228 36 242 36 247 40" fill="#1E293B" />
      <circle cx="231" cy="43" r="1.2" fill="#1E293B" />
      <circle cx="238" cy="43" r="1.2" fill="#1E293B" />
      <path d="M232 48C234 50 237 50 239 48" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  </svg>
);

interface CampusMapGraphicProps {
  selectedZone: CampusZoneName;
  onSelectZone?: (zone: CampusZoneName) => void;
  heightClass?: string;
}

export const CampusMapGraphic: React.FC<CampusMapGraphicProps> = ({
  selectedZone,
  onSelectZone,
  heightClass = 'h-36',
}) => {
  const activeInfo =
    SAFETY_ZONES.find((z) => z.name === selectedZone) ?? SAFETY_ZONES[0];

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#ECF3E8] select-none`}
    >
      {/* Stylized InhaTC Campus Architectural Map SVG */}
      <svg
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        {/* Campus Lawn Base */}
        <rect width="360" height="150" fill="#E6F0E1" />
        {/* Green Park Areas */}
        <rect x="18" y="14" width="84" height="58" rx="8" fill="#D2E6C8" />
        <rect x="118" y="12" width="136" height="62" rx="10" fill="#D7E9CE" />
        <rect x="266" y="10" width="84" height="128" rx="10" fill="#CFE4C4" />
        <rect x="18" y="84" width="106" height="56" rx="8" fill="#D5E8CB" />
        <rect x="136" y="86" width="118" height="54" rx="8" fill="#DAEBD1" />

        {/* Campus Walkways & Roads */}
        <path d="M0 78H360" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M110 0V150" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M258 0V150" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M110 42H258" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M60 78V150" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M185 78V150" stroke="#FFFFFF" strokeWidth="5" />

        {/* Campus Buildings Footprints */}
        {/* 도서관 */}
        <rect x="44" y="26" width="50" height="32" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="52" y="34" width="34" height="16" rx="2" fill="#E2E8F0" />

        {/* 7호관 / 종합관 */}
        <rect x="138" y="26" width="88" height="32" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="150" y="96" width="76" height="30" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* 학생회관 */}
        <rect x="228" y="48" width="24" height="22" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* 운동장 / 트랙 */}
        <rect x="282" y="30" width="54" height="90" rx="24" fill="#E4EFDC" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="292" y="42" width="34" height="66" rx="16" fill="#C7DFB9" />

        {/* 정문 / 후문 Building */}
        <rect x="28" y="96" width="24" height="34" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* Tree Dots */}
        <circle cx="128" cy="22" r="4" fill="#B5D4A6" />
        <circle cx="244" cy="22" r="4" fill="#B5D4A6" />
        <circle cx="96" cy="96" r="4" fill="#B5D4A6" />
        <circle cx="242" cy="118" r="4" fill="#B5D4A6" />
      </svg>

      {/* Clickable Zone Pins */}
      {SAFETY_ZONES.map((zone) => {
        const isActive = zone.name === activeInfo.name;
        return (
          <button
            key={zone.id}
            type="button"
            onClick={() => onSelectZone?.(zone.name)}
            style={{ left: `${zone.mapX}%`, top: `${zone.mapY}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none group"
            aria-label={`${zone.name} 안전구역 선택`}
          >
            {isActive ? (
              <div className="flex flex-col items-center">
                <span className="bg-[#4C47E8] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-[0_4px_12px_rgba(76,71,232,0.4)] whitespace-nowrap mb-1">
                  {zone.name}
                </span>
                <span className="w-4 h-4 rounded-full bg-[#4C47E8] border-2 border-white shadow-md flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>
              </div>
            ) : (
              <span className="w-3.5 h-3.5 rounded-full bg-[#475569]/85 group-hover:bg-[#4C47E8] border-2 border-white shadow-sm block transition-transform group-hover:scale-125" />
            )}
          </button>
        );
      })}

      {/* Campus Safety Indicator Pin (Top Right Corner accent matching screenshot) */}
      <span
        className="absolute top-3 right-3 w-3.5 h-3.5 rounded-full bg-[#FA5A2E] border-2 border-white shadow-sm"
        title="CCTV 관제 연동"
      />
    </div>
  );
};

interface ProductVisualProps {
  listing: Pick<Listing, 'title' | 'image_url' | 'category' | 'fallback_art'>;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ listing, className = 'w-full h-full' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (listing.image_url && !imgFailed) {
    return (
      <img
        src={listing.image_url}
        alt={listing.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }

  // Determine art type from fallback_art or title/category keywords
  const art =
    listing.fallback_art && listing.fallback_art !== 'default'
      ? listing.fallback_art
      : listing.title.includes('맥북')
        ? 'macbook'
        : listing.title.includes('계산기')
          ? 'calculator'
          : listing.title.includes('자바')
            ? 'java_book'
            : listing.title.includes('잠바') || listing.category.includes('잠바')
              ? 'jacket'
              : listing.title.includes('전자레인지') || listing.category.includes('자취')
                ? 'microwave'
                : listing.category.includes('서적')
                  ? 'math_book'
                  : 'default';

  if (art === 'macbook') {
    return (
      <div className={`${className} bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] flex items-center justify-center p-3`}>
        <svg viewBox="0 0 160 110" className="w-full h-full max-w-[136px]" fill="none">
          {/* Screen */}
          <rect x="26" y="16" width="108" height="68" rx="6" fill="#1E293B" />
          <rect x="31" y="21" width="98" height="58" rx="3" fill="url(#mbScreen)" />
          <defs>
            <linearGradient id="mbScreen" x1="31" y1="21" x2="129" y2="79" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4C47E8" />
              <stop offset="55%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Code window UI inside laptop */}
          <rect x="42" y="32" width="52" height="6" rx="2" fill="#FFFFFF" opacity="0.85" />
          <rect x="42" y="43" width="38" height="4" rx="2" fill="#FFFFFF" opacity="0.55" />
          <rect x="42" y="51" width="64" height="4" rx="2" fill="#FFFFFF" opacity="0.45" />
          {/* Base */}
          <path d="M14 84H146L138 92H22L14 84Z" fill="#CBD5E1" />
          <rect x="66" y="84" width="28" height="3" rx="1.5" fill="#94A3B8" />
        </svg>
      </div>
    );
  }

  if (art === 'calculator') {
    return (
      <div className={`${className} bg-gradient-to-br from-[#F4F6FB] to-[#E8EDF7] flex items-center justify-center p-3`}>
        <svg viewBox="0 0 120 120" className="w-full h-full max-w-[104px]" fill="none">
          <rect x="28" y="10" width="64" height="100" rx="9" fill="#1E293B" />
          <rect x="33" y="15" width="54" height="90" rx="6" fill="#334155" />
          {/* LCD Screen */}
          <rect x="38" y="22" width="44" height="20" rx="3" fill="#CBD5C0" />
          <text x="77" y="36" textAnchor="end" fill="#1E293B" fontSize="9" fontWeight="700" fontFamily="monospace">
            sin(45°)
          </text>
          {/* Function keys */}
          <circle cx="43" cy="52" r="3" fill="#4C47E8" />
          <circle cx="54" cy="52" r="3" fill="#94A3B8" />
          <circle cx="66" cy="52" r="3" fill="#94A3B8" />
          <circle cx="77" cy="52" r="3" fill="#FA5A2E" />
          {/* Number keypad */}
          {[63, 75, 87, 97].map((y, ri) =>
            [40, 52, 64, 76].map((x, ci) => (
              <rect
                key={`${ri}-${ci}`}
                x={x - 4}
                y={y - 3.5}
                width="8.5"
                height="6.5"
                rx="1.5"
                fill={ci === 3 && ri === 3 ? '#FA5A2E' : '#E2E8F0'}
              />
            ))
          )}
        </svg>
      </div>
    );
  }

  if (art === 'java_book' || art === 'math_book') {
    const isJava = art === 'java_book';
    return (
      <div className={`${className} bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] flex items-center justify-center p-3`}>
        <svg viewBox="0 0 120 120" className="w-full h-full max-w-[102px]" fill="none">
          {/* Book shadow */}
          <ellipse cx="62" cy="106" rx="36" ry="5" fill="#4C47E8" opacity="0.14" />
          {/* Back pages */}
          <rect x="28" y="16" width="66" height="84" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Front cover */}
          <rect
            x="24"
            y="14"
            width="64"
            height="84"
            rx="5"
            fill={isJava ? '#4C47E8' : '#2563EB'}
          />
          <rect x="24" y="14" width="10" height="84" rx="2" fill={isJava ? '#3730A3' : '#1D4ED8'} />
          {/* Cover band */}
          <rect x="40" y="28" width="40" height="6" rx="2" fill="#FFFFFF" />
          <rect x="40" y="38" width="28" height="4" rx="2" fill="#C7D2FE" />
          <rect x="40" y="54" width="40" height="22" rx="4" fill="#FFFFFF" opacity="0.16" />
          <text x="60" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            {isJava ? 'JAVA' : 'MATH'}
          </text>
          <rect x="40" y="83" width="24" height="5" rx="2.5" fill="#FA5A2E" />
        </svg>
      </div>
    );
  }

  if (art === 'jacket') {
    return (
      <div className={`${className} bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] flex items-center justify-center p-3`}>
        <svg viewBox="0 0 120 120" className="w-full h-full max-w-[104px]" fill="none">
          {/* Sleeves */}
          <path d="M34 32L14 54L24 68L36 52V32Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M86 32L106 54L96 68L84 52V32Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Navy body */}
          <path d="M36 28H84V94H36V28Z" rx="6" fill="#1E293B" />
          {/* Collar stripes */}
          <path d="M46 26C52 34 68 34 74 26" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          {/* Center snap line */}
          <line x1="60" y1="34" x2="60" y2="94" stroke="#334155" strokeWidth="2" />
          {/* InhaTC Crest Patch */}
          <rect x="66" y="42" width="12" height="14" rx="3" fill="#4C47E8" />
          <text x="72" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800">
            ITC
          </text>
          {/* Bottom rib */}
          <rect x="36" y="86" width="48" height="8" rx="2" fill="#0F172A" />
          <line x1="36" y1="90" x2="84" y2="90" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (art === 'microwave') {
    return (
      <div className={`${className} bg-gradient-to-br from-[#F5F3EF] to-[#E7E3DC] flex items-center justify-center p-3`}>
        <svg viewBox="0 0 140 110" className="w-full h-full max-w-[126px]" fill="none">
          {/* Countertop */}
          <rect x="8" y="82" width="124" height="14" rx="3" fill="#D6D1C7" />
          {/* Microwave body */}
          <rect x="18" y="26" width="104" height="58" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Door glass */}
          <rect x="26" y="34" width="64" height="42" rx="4" fill="#1E293B" />
          <rect x="30" y="38" width="56" height="34" rx="2" fill="#334155" />
          {/* Reflection */}
          <path d="M34 42L48 42L38 66L32 66Z" fill="#FFFFFF" opacity="0.12" />
          {/* Control Panel */}
          <rect x="96" y="34" width="18" height="12" rx="2" fill="#0F172A" />
          <text x="105" y="43" textAnchor="middle" fill="#34D399" fontSize="6.5" fontFamily="monospace">
            02:00
          </text>
          <circle cx="105" cy="58" r="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="98" y="69" width="14" height="6" rx="2" fill="#4C47E8" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${className} bg-gradient-to-br from-[#EEF0FF] to-[#E2E6FA] flex flex-col items-center justify-center p-3 text-[#4C47E8]`}>
      <svg viewBox="0 0 64 64" className="w-10 h-10 mb-1" fill="none">
        <rect x="12" y="16" width="40" height="32" rx="6" fill="#4C47E8" opacity="0.16" />
        <path d="M22 36L29 29L35 35L41 28L46 36H22Z" fill="#4C47E8" />
        <circle cx="24" cy="24" r="3" fill="#FA5A2E" />
      </svg>
      <span className="text-[10px] font-semibold text-[#4C47E8]/80 truncate max-w-full px-1">
        {listing.category}
      </span>
    </div>
  );
};

interface StudentAvatarProps {
  name: string;
  sizeClass?: string;
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({
  name,
  sizeClass = 'w-12 h-12',
}) => {
  const initial = name.slice(0, 1) || '학';
  const isJieun = name === '이지은';

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border border-[#E2E8F0] shrink-0 flex items-center justify-center ${
        isJieun
          ? 'bg-gradient-to-br from-[#EEF0FF] to-[#DBEAFE]'
          : 'bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0]'
      }`}
    >
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="24" fill={isJieun ? '#EEF0FF' : '#F1F5F9'} />
        <circle cx="24" cy="18" r="7.5" fill={isJieun ? '#4C47E8' : '#64748B'} opacity="0.85" />
        <path
          d="M11 41C11 33.5 16.8 29 24 29C31.2 29 37 33.5 37 41"
          fill={isJieun ? '#4C47E8' : '#64748B'}
          opacity="0.75"
        />
        <text
          x="24"
          y="21"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
        >
          {initial}
        </text>
      </svg>
    </div>
  );
};
