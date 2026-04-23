import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Mail,
  Calendar,
  FileText,
  Users,
  ClipboardList,
  Clock,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@components/ui/badge';
import { Button } from '@components/ui/button';

export default function HomePage() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentStatus, setCurrentStatus] = useState<string>("외근중");
  const [clockInTime, setClockInTime] = useState<string>("14:33:02");
  const [clockOutTime, setClockOutTime] = useState<string>("00:00:00");

  // 실시간 시계 업데이트
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const formatDate = (date: Date) => {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayOfWeek = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()];
    return `${month}월 ${day}일 (${dayOfWeek})`;
  };

  const workStatusOptions = [
    { id: "personal", label: "개인외출" },
    { id: "business", label: "외근" },
    { id: "official", label: "공외출" },
    { id: "half", label: "반차" },
    { id: "annual", label: "연차" },
    { id: "public", label: "공가" },
  ];

  const quickMenus = [
    { id: "mail", icon: Mail, label: "메일", count: 5, path: "/mail" },
    { id: "calendar", icon: Calendar, label: "일정", path: "/schedule" },
    { id: "approval", icon: FileText, label: "전자결재", count: 3, path: "/approval" },
    { id: "board", icon: ClipboardList, label: "게시판", path: "/board" },
    { id: "attendance", icon: Clock, label: "근태/휴가", path: "/attendance" },
    { id: "contacts", icon: Users, label: "주소록", path: "/contacts" },
  ];

  const approvalItems = [
    {
      id: 1,
      type: "휴가신청",
      requester: "김철수",
      date: "2025-10-23",
      status: "대기",
    },
    {
      id: 2,
      type: "지출결의",
      requester: "이영희",
      date: "2025-10-22",
      status: "대기",
    },
    {
      id: 3,
      type: "출장신청",
      requester: "박민수",
      date: "2025-10-22",
      status: "진행중",
    },
  ];

  const recentNotifications = [
    {
      id: 1,
      type: "결재",
      title: "휴가 신청 결재 요청",
      time: "5분 전",
      status: "대기",
    },
    {
      id: 2,
      type: "메일",
      title: "프로젝트 미팅 일정 안내",
      time: "1시간 전",
      status: "읽지 않음",
    },
    {
      id: 3,
      type: "일정",
      title: "팀 회의 (오후 3시)",
      time: "2시간 전",
      status: "알림",
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-8 flex flex-col gap-6 md:gap-8">
      {/* 근무 출퇴근 위젯 + 결재 대기 문서 (같은 행에) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {/* 근무 출퇴근 위젯 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">{formatDate(currentTime)}</div>
              <div className="text-3xl font-bold" style={{ color: "#2A4B9B" }}>
                {formatTime(currentTime)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge 
                className="px-3 py-1 text-xs"
                style={{ backgroundColor: "#E6FAF6", color: "#1FC5A8" }}
              >
                {currentStatus}
              </Badge>
            </div>
          </div>

          {/* 출퇴근 버튼 */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* 출근하기 */}
            <div className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: "#E6FAF6" }}
                onClick={() => {
                  const now = new Date();
                  setClockInTime(formatTime(now));
                }}
              >
                <ArrowDown className="h-5 w-5" style={{ color: "#1FC5A8" }} />
              </button>
              <div className="text-xs font-medium mb-1" style={{ color: "#2A4B9B" }}>출근하기</div>
              <div className="text-xs text-gray-500">{clockInTime}</div>
            </div>

            {/* 퇴근하기 */}
            <div className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: "#E6FAF6" }}
                onClick={() => {
                  const now = new Date();
                  setClockOutTime(formatTime(now));
                }}
              >
                <ArrowRight className="h-5 w-5" style={{ color: "#1FC5A8" }} />
              </button>
              <div className="text-xs font-medium mb-1" style={{ color: "#2A4B9B" }}>퇴근하기</div>
              <div className="text-xs text-gray-500">{clockOutTime}</div>
            </div>
          </div>

          {/* 근무 상태 선택 버튼 */}
          <div className="grid grid-cols-3 gap-2">
            {workStatusOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setCurrentStatus(option.label)}
                className={`px-2 py-1.5 text-xs border rounded-lg transition-colors ${
                  currentStatus === option.label
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                style={{
                  color: currentStatus === option.label ? "#2A4B9B" : "#374151",
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 결재 대기 문서 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 style={{ color: "#2A4B9B" }}>결재 대기 문서</h3>
              <p className="text-sm text-muted-foreground">빠른 처리가 필요합니다</p>
            </div>
            <Badge className="text-white" style={{ backgroundColor: "#1FC5A8" }}>
              {approvalItems.length}건
            </Badge>
          </div>
          <div className="space-y-3">
            {approvalItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "#F0F4FB" }}
                  >
                    <FileText className="h-5 w-5" style={{ color: "#2A4B9B" }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm" style={{ color: "#2A4B9B" }}>
                        {item.type}
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {item.requester}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
                <ArrowUpRight 
                  className="h-4 w-4 text-muted-foreground group-hover:text-gray-900 transition-colors" 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 빠른 메뉴 */}
      <section>
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <h2 style={{ color: "#2A4B9B" }}>빠른 메뉴</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {quickMenus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => navigate(menu.path)}
              className="bg-white p-5 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all group"
            >
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center relative group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "#F0F4FB" }}
                >
                  <menu.icon className="h-6 w-6" style={{ color: "#2A4B9B" }} />
                  {menu.count && (
                    <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
                      style={{ backgroundColor: "#1FC5A8" }}
                    >
                      {menu.count}
                    </span>
                  )}
                </div>
                <span className="text-sm" style={{ color: "#2A4B9B" }}>
                  {menu.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 오늘의 일정 + 최근 활동 */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        {/* 오늘의 일정 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 style={{ color: "#2A4B9B" }}>오늘의 일정</h3>
              <p className="text-sm text-muted-foreground">2025년 10월 27일</p>
            </div>
            <Badge className="text-white" style={{ backgroundColor: "#1FC5A8" }}>
              7건
            </Badge>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">10:00</div>
                <div 
                  className="w-px h-16 mx-auto mt-2"
                  style={{ backgroundColor: "#E5E7EB" }}
                />
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "#2A4B9B" }}
                  />
                  <span className="text-sm" style={{ color: "#2A4B9B" }}>
                    팀 회의
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">10:00 - 11:00 · 회의실 A</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">14:00</div>
                <div 
                  className="w-px h-16 mx-auto mt-2"
                  style={{ backgroundColor: "#E5E7EB" }}
                />
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "#1FC5A8" }}
                  />
                  <span className="text-sm" style={{ color: "#2A4B9B" }}>
                    프로젝트 리뷰
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">14:00 - 15:30 · 온라인</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">16:00</div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "#2A4B9B" }}
                  />
                  <span className="text-sm" style={{ color: "#2A4B9B" }}>
                    1:1 미팅
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">16:00 - 16:30 · 회의실 B</p>
              </div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full mt-4 hover:bg-gray-100"
            style={{ color: "#2A4B9B" }}
          >
            전체 일정 보기
          </Button>
        </div>

        {/* 최근 활동 */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="mb-6">
            <h3 style={{ color: "#2A4B9B" }}>최근 활동</h3>
            <p className="text-sm text-muted-foreground">실시간 업데이트</p>
          </div>
          <div className="space-y-4">
            {recentNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex gap-3 group cursor-pointer"
              >
                <div className="relative">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ 
                      backgroundColor: notification.type === "결재" 
                        ? "#F0F4FB" 
                        : notification.type === "메일" 
                        ? "#E6FAF6" 
                        : "#FEF3E2" 
                    }}
                  >
                    {notification.type === "결재" && (
                      <FileText className="h-4 w-4" style={{ color: "#2A4B9B" }} />
                    )}
                    {notification.type === "메일" && (
                      <Mail className="h-4 w-4" style={{ color: "#1FC5A8" }} />
                    )}
                    {notification.type === "일정" && (
                      <Calendar className="h-4 w-4" style={{ color: "#F59E0B" }} />
                    )}
                  </div>
                  {notification.id !== recentNotifications.length && (
                    <div 
                      className="absolute left-4 top-8 w-px h-6"
                      style={{ backgroundColor: "#E5E7EB" }}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm mb-1 group-hover:text-gray-900 transition-colors">
                    {notification.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

