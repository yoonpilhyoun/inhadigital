import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AppScreen,
  CampusZoneName,
  ChatAppointment,
  ChatMessage,
  Listing,
  UserProfile,
} from './types';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_CHAT_MESSAGES,
  RECOMMENDED_SLOTS,
  SEED_LISTINGS,
} from './data/seedData';
import { fetchListings, updateListingLikes } from './lib/supabase';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeScreen } from './components/HomeScreen';
import { DetailScreen } from './components/DetailScreen';
import { EnrollScreen } from './components/EnrollScreen';
import { ChatScreen } from './components/ChatScreen';
import { SafetyZoneScreen } from './components/SafetyZoneScreen';
import { MyInhaScreen } from './components/MyInhaScreen';
import { BottomNav } from './components/BottomNav';

const LIKED_IDS_STORAGE_KEY = 'inhatc_market_liked_ids_v1';

function getCurrentTimeLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function readInitialLikes(): string[] {
  try {
    const raw = localStorage.getItem(LIKED_IDS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read error
  }
  return ['seed-java-book', 'seed-macbook-m2', 'seed-varsity-jacket'];
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('onboarding');
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('home');

  const [listings, setListings] = useState<Listing[]>(SEED_LISTINGS);
  const [isLoadingListings, setIsLoadingListings] = useState<boolean>(true);

  const [selectedListingId, setSelectedListingId] = useState<string>('seed-java-book');
  const [chatListingId, setChatListingId] = useState<string>('seed-java-book');

  const [likedIds, setLikedIds] = useState<string[]>(readInitialLikes);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [hasUnreadChat, setHasUnreadChat] = useState<boolean>(true);
  const [appointment, setAppointment] = useState<ChatAppointment>({
    slotId: RECOMMENDED_SLOTS[0].id,
    slotLabel: RECOMMENDED_SLOTS[0].label,
    zone: '7호관/종합관 앞',
    confirmed: false,
  });

  const [notifications, setNotifications] = useState([
    { id: 'n-1', title: '김민수 학우가 7호관 앞 직거래 메시지를 보냈어요', time: '방금 전' },
    { id: 'n-2', title: '찜한 [맥북 에어 M2 실습용]에 12명이 조회 중이에요', time: '14분 전' },
  ]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const appTopRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    appTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Load initial listings from Supabase (with automatic fallback to seed/local data)
  useEffect(() => {
    let mounted = true;
    setIsLoadingListings(true);

    fetchListings()
      .then(({ listings: fetched }) => {
        if (!mounted) return;
        setListings(fetched);
      })
      .finally(() => {
        if (mounted) setIsLoadingListings(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // Persist liked IDs locally
  useEffect(() => {
    try {
      localStorage.setItem(LIKED_IDS_STORAGE_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore
    }
  }, [likedIds]);

  const selectedListing = useMemo(() => {
    return listings.find((l) => l.id === selectedListingId) ?? listings[0] ?? SEED_LISTINGS[0];
  }, [listings, selectedListingId]);

  const chatListing = useMemo(() => {
    return listings.find((l) => l.id === chatListingId) ?? listings[0] ?? SEED_LISTINGS[0];
  }, [listings, chatListingId]);

  const navigateTo = useCallback(
    (next: AppScreen) => {
      if (next !== 'detail') {
        setPreviousScreen(screen);
      }
      if (next === 'chat') {
        setHasUnreadChat(false);
      }
      setScreen(next);
      window.scrollTo({ top: 0 });
    },
    [screen]
  );

  const handleOnboardingComplete = (
    studentId: string,
    method: 'webmail' | 'student_id'
  ) => {
    setUserProfile((prev) => ({
      ...prev,
      studentId,
      email: `${studentId}@itc.ac.kr`,
      verifiedMethod: method,
    }));
    navigateTo('home');
    showToast('인하공전 재학생 인증이 완료되었어요! 환영합니다.');
  };

  const handleSelectListing = (listing: Listing) => {
    setPreviousScreen(screen);
    setSelectedListingId(listing.id);
    setScreen('detail');
    window.scrollTo({ top: 0 });
  };

  const handleToggleLike = (listing: Listing) => {
    const alreadyLiked = likedIds.includes(listing.id);
    const nextLikes = Math.max(0, listing.likes_count + (alreadyLiked ? -1 : 1));

    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== listing.id) : [listing.id, ...prev]
    );
    setListings((prev) =>
      prev.map((item) =>
        item.id === listing.id ? { ...item, likes_count: nextLikes } : item
      )
    );

    updateListingLikes(listing.id, nextLikes);
    showToast(alreadyLiked ? '찜 목록에서 해제했어요.' : '찜한 상품에 저장했어요.');
  };

  const handleListingCreated = (created: Listing, persistedToDb: boolean) => {
    setListings((prev) => [created, ...prev.filter((item) => item.id !== created.id)]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `'${created.title}' 매물이 캠퍼스 마켓에 등록되었어요`,
        time: '방금 전',
      },
      ...prev,
    ]);
    setScreen('home');
    scrollToTop();
    showToast(
      persistedToDb
        ? '캠퍼스 마켓에 실시간으로 등록되었어요!'
        : '캠퍼스 마켓에 등록되었어요! (로컬 동기화 완료)'
    );
  };

  const handleOpenChatFromDetail = (
    listing: Listing,
    selectedZone: CampusZoneName,
    reserved = false
  ) => {
    const isDifferentListing = chatListingId !== listing.id;
    setChatListingId(listing.id);
    setAppointment((prev) => ({
      ...prev,
      zone: selectedZone,
      confirmed: isDifferentListing ? false : prev.confirmed,
    }));

    if (isDifferentListing) {
      setChatMessages([
        {
          id: `msg-init-1-${Date.now()}`,
          sender: 'peer',
          text: `안녕하세요! '${listing.title}' 관심 가져주셔서 감사해요. ${selectedZone}에서 바로 거래 가능하세요?`,
          time: getCurrentTimeLabel(),
        },
        {
          id: `msg-init-2-${Date.now()}`,
          sender: 'me',
          text: reserved
            ? `네! ${selectedZone} 안전결제 예약했어요. 공강 시간 맞춰볼게요 :)`
            : '네 좋아요! 제 공강 시간표랑 맞춰볼게요',
          time: getCurrentTimeLabel(),
        },
      ]);
    } else if (reserved) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg-res-${Date.now()}`,
          sender: 'system',
          text: `${selectedZone} 에스크로 안전결제 예약이 완료되었습니다.`,
          time: getCurrentTimeLabel(),
        },
      ]);
    }

    setHasUnreadChat(false);
    setPreviousScreen('detail');
    setScreen('chat');
    window.scrollTo({ top: 0 });
  };

  const handleSendMessage = (text: string) => {
    const nowTime = getCurrentTimeLabel();
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      time: nowTime,
    };
    setChatMessages((prev) => [...prev, userMsg]);

    // Natural peer response after short delay
    window.setTimeout(() => {
      const replyPool = [
        '네 확인했어요! 공강 시간 맞춰서 안전구역에서 뵐게요 :)',
        '좋아요! 도착하시면 채팅 한 번만 남겨주세요~',
        '알겠습니다! 에스크로 결제 확인되면 바로 챙겨 나갈게요!',
      ];
      const replyText = replyPool[Math.floor(Math.random() * replyPool.length)];
      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg-reply-${Date.now()}`,
          sender: 'peer',
          text: replyText,
          time: getCurrentTimeLabel(),
        },
      ]);
    }, 850);
  };

  const handleConfirmAppointment = (
    slotId: string,
    slotLabel: string,
    zone: CampusZoneName
  ) => {
    setAppointment({
      slotId,
      slotLabel,
      zone,
      confirmed: true,
      confirmedAt: getCurrentTimeLabel(),
    });
    setChatMessages((prev) => [
      ...prev,
      {
        id: `msg-confirm-${Date.now()}`,
        sender: 'system',
        text: `${slotLabel} · ${zone} 직거래 약속이 확정되었어요!`,
        time: getCurrentTimeLabel(),
      },
    ]);
    setNotifications((prev) => [
      {
        id: `n-appt-${Date.now()}`,
        title: `${slotLabel} ${zone} 직거래 약속이 확정되었어요`,
        time: '방금 전',
      },
      ...prev,
    ]);
    showToast('약속이 확정되었어요! 30분 전에 푸시 알림을 보내드릴게요.');
  };

  const handleEditAppointment = () => {
    setAppointment((prev) => ({ ...prev, confirmed: false }));
    showToast('원하시는 공강 시간 슬롯을 다시 선택해 주세요.');
  };

  const handleChangeAppointmentZone = (zone: CampusZoneName) => {
    setAppointment((prev) => ({ ...prev, zone }));
    showToast(`거래 안전구역이 '${zone}'으로 변경되었어요.`);
  };

  const showBottomNav =
    screen === 'home' ||
    screen === 'safety' ||
    screen === 'enroll' ||
    screen === 'chat' ||
    screen === 'my';

  return (
    <div className="min-h-screen w-full bg-[#EAEEF5] flex justify-center">
      {/* Mobile App Frame (max-w-430px centered) */}
      <div
        ref={appTopRef}
        className="w-full max-w-[430px] min-h-screen bg-[#F8F9FC] flex flex-col relative shadow-[0_12px_48px_rgba(15,23,42,0.12)] sm:border-x sm:border-[#DCE2EE]"
      >
        {/* Global Floating Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[396px] pointer-events-none"
          >
            <div className="bg-[#111827]/95 text-white text-[13px] font-bold px-4 py-3 rounded-2xl shadow-xl text-center backdrop-blur-sm">
              {toastMessage}
            </div>
          </div>
        )}

        {/* Active Screen Render */}
        {screen === 'onboarding' && (
          <OnboardingScreen
            onComplete={handleOnboardingComplete}
            onToast={showToast}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            listings={listings}
            isLoading={isLoadingListings}
            likedIds={likedIds}
            onSelectListing={handleSelectListing}
            onOpenSafetyZones={() => navigateTo('safety')}
            notifications={notifications}
          />
        )}

        {screen === 'safety' && (
          <SafetyZoneScreen
            listings={listings}
            onSelectListing={handleSelectListing}
          />
        )}

        {screen === 'detail' && (
          <DetailScreen
            listing={selectedListing}
            isLiked={likedIds.includes(selectedListing.id)}
            onBack={() =>
              setScreen(previousScreen === 'detail' ? 'home' : previousScreen)
            }
            onToggleLike={handleToggleLike}
            onOpenChat={handleOpenChatFromDetail}
            onToast={showToast}
          />
        )}

        {screen === 'enroll' && (
          <EnrollScreen
            userProfile={userProfile}
            onClose={() => navigateTo('home')}
            onCreated={handleListingCreated}
            onToast={showToast}
          />
        )}

        {screen === 'chat' && (
          <ChatScreen
            listing={chatListing}
            messages={chatMessages}
            appointment={appointment}
            onBack={() => navigateTo('home')}
            onSendMessage={handleSendMessage}
            onConfirmAppointment={handleConfirmAppointment}
            onEditAppointment={handleEditAppointment}
            onChangeZone={handleChangeAppointmentZone}
          />
        )}

        {screen === 'my' && (
          <MyInhaScreen
            userProfile={userProfile}
            listings={listings}
            likedIds={likedIds}
            onSelectListing={handleSelectListing}
            onUpdateFreeTimes={(freeTimes) => {
              setUserProfile((prev) => ({ ...prev, freeTimes }));
              showToast('공강 시간표가 업데이트되었어요.');
            }}
            onRevisitOnboarding={() => navigateTo('onboarding')}
            onToast={showToast}
          />
        )}

        {/* Fixed Bottom 5-Tab Bar on Main Screens */}
        {showBottomNav && (
          <BottomNav
            activeScreen={screen}
            onNavigate={navigateTo}
            hasUnreadChat={hasUnreadChat}
          />
        )}
      </div>
    </div>
  );
}
