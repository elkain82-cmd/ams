import React, { useState } from "react";
import {
  Bell,
  Mail,
  Calendar,
  FileText,
  Users,
  ClipboardList,
  Settings,
  LogOut,
  Home,
  Clock,
  UserCircle,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { AmsLogo } from "./AmsLogo";
import { MailPage } from "./MailPage";
import { AttendancePage } from "./AttendancePage";
import { HRPage } from "./HRPage";
import { ApprovalPage } from "./ApprovalPage";
import { SchedulePage } from "./SchedulePage";
import { ContactsPage } from "./ContactsPage";

interface MainPageProps {
  onLogout: () => void;
}

export function MainPage({ onLogout }: MainPageProps) {
  const [selectedMenu, setSelectedMenu] = useState("home");

  // 메인 사이드바를 Primary Blue로 통일
  const currentSidebarColor = "#2A4B9B";

  const quickMenus = [
    { id: "mail", icon: Mail, label: "메일", count: 5 },
    { id: "calendar", icon: Calendar, label: "일정" },
    { id: "approval", icon: FileText, label: "전자결재", count: 3 },
    { id: "board", icon: ClipboardList, label: "게시판" },
    { id: "attendance", icon: Clock, label: "근태/휴가" },
    { id: "contacts", icon: Users, label: "주소록" },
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-sm"
        style={{
          background: "linear-gradient(to bottom, #ffffff 0%, #fafafa 100%)",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
          <div className="flex items-center gap-3 md:gap-6">
            <button
              onClick={() => setSelectedMenu("home")}
              className="hover:opacity-80 transition-opacity"
            >
              <AmsLogo size="sm" showText={true} />
            </button>
            <Separator orientation="vertical" className="h-6 hidden md:block" />
            <div className="hidden md:block">
              <p className="text-sm text-muted-foreground">
                2025년 10월 27일 월요일
              </p>
              <p className="text-xs text-muted-foreground">
                오늘도 좋은 하루 되세요
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-gray-100 transition-colors"
            >
              <Bell className="h-5 w-5" style={{ color: "#6B7280" }} />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: "#1FC5A8" }}
              ></span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-gray-100 transition-colors hidden sm:flex"
            >
              <Settings className="h-5 w-5" style={{ color: "#6B7280" }} />
            </Button>
            <Separator orientation="vertical" className="h-8 hidden md:block" />
            <div className="flex items-center gap-2 md:gap-3 md:pl-2">
              <div className="text-right hidden md:block">
                <p className="text-sm">홍길동</p>
                <p className="text-xs text-muted-foreground">개발팀 · 대리</p>
              </div>
              <Avatar className="h-9 w-9 md:h-10 md:w-10 ring-2 ring-gray-100">
                <AvatarFallback
                  style={{ backgroundColor: "#F0F4FB", color: "#2A4B9B" }}
                >
                  홍길동
                </AvatarFallback>
              </Avatar>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              className="hover:bg-gray-100 transition-colors hidden sm:flex"
            >
              <LogOut className="h-5 w-5" style={{ color: "#6B7280" }} />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Icon Sidebar */}
        <aside
          className="hidden lg:flex w-16 border-r border-gray-100 min-h-[calc(100vh-64px)] flex-col items-center py-4 gap-2 transition-colors duration-300"
          style={{ backgroundColor: currentSidebarColor }}
        >
          <button
            onClick={() => setSelectedMenu("home")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "home" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="HOME"
          >
            <Home
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "home"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <Separator className="w-8 my-2" />

          <button
            onClick={() => setSelectedMenu("mail")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors relative ${
              selectedMenu === "mail" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="메일"
          >
            <Mail
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "mail"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
            <span
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
              style={{ backgroundColor: "#1FC5A8" }}
            >
              5
            </span>
          </button>

          <button
            onClick={() => setSelectedMenu("calendar")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "calendar" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="일정"
          >
            <Calendar
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "calendar"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <button
            onClick={() => setSelectedMenu("approval")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors relative ${
              selectedMenu === "approval" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="전자결재"
          >
            <FileText
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "approval"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
            <span
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
              style={{ backgroundColor: "#1FC5A8" }}
            >
              3
            </span>
          </button>

          <button
            onClick={() => setSelectedMenu("board")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "board" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="게시판"
          >
            <ClipboardList
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "board"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <button
            onClick={() => setSelectedMenu("attendance")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "attendance"
                ? "bg-white/20"
                : "hover:bg-white/10"
            }`}
            title="근태/휴가"
          >
            <Clock
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "attendance"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <button
            onClick={() => setSelectedMenu("contacts")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "contacts" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="주소록"
          >
            <Users
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "contacts"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <Separator className="w-8 my-2" />

          <button
            onClick={() => setSelectedMenu("hr")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "hr" ? "bg-white/20" : "hover:bg-white/10"
            }`}
            title="인사관리"
          >
            <UserCircle
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "hr"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>

          <button
            onClick={() => setSelectedMenu("ams-admin")}
            className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
              selectedMenu === "ams-admin"
                ? "bg-white/20"
                : "hover:bg-white/10"
            }`}
            title="하이허브관리"
          >
            <Settings
              className="h-5 w-5"
              style={{
                color:
                  selectedMenu === "ams-admin"
                    ? "#FFFFFF"
                    : "rgba(255, 255, 255, 0.7)",
              }}
            />
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50">
          {selectedMenu === "mail" ? (
            <MailPage />
          ) : selectedMenu === "calendar" ? (
            <SchedulePage />
          ) : selectedMenu === "approval" ? (
            <ApprovalPage />
          ) : selectedMenu === "attendance" ? (
            <AttendancePage />
          ) : selectedMenu === "contacts" ? (
            <ContactsPage />
          ) : selectedMenu === "hr" ? (
            <HRPage />
          ) : (
            <div className="max-w-[1600px] mx-auto p-4 md:p-8 flex flex-col gap-6 md:gap-8">
              {/* Top Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 order-2 lg:order-1">
                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#F0F4FB" }}
                    >
                      <Mail className="h-6 w-6" style={{ color: "#2A4B9B" }} />
                    </div>
                    <Badge
                      className="text-white"
                      style={{ backgroundColor: "#1FC5A8" }}
                    >
                      +2
                    </Badge>
                  </div>
                  <h3 className="text-3xl mb-1" style={{ color: "#2A4B9B" }}>
                    5
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    읽지 않은 메일
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#F0F4FB" }}
                    >
                      <FileText
                        className="h-6 w-6"
                        style={{ color: "#2A4B9B" }}
                      />
                    </div>
                    <Badge
                      className="text-white"
                      style={{ backgroundColor: "#1FC5A8" }}
                    >
                      +1
                    </Badge>
                  </div>
                  <h3 className="text-3xl mb-1" style={{ color: "#2A4B9B" }}>
                    3
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    결재 대기 문서
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#E6FAF6" }}
                    >
                      <Calendar
                        className="h-6 w-6"
                        style={{ color: "#1FC5A8" }}
                      />
                    </div>
                  </div>
                  <h3 className="text-3xl mb-1" style={{ color: "#1FC5A8" }}>
                    7
                  </h3>
                  <p className="text-sm text-muted-foreground">오늘의 일정</p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#F0F4FB" }}
                    >
                      <Clock className="h-6 w-6" style={{ color: "#2A4B9B" }} />
                    </div>
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  <h3 className="text-3xl mb-1" style={{ color: "#2A4B9B" }}>
                    5.5h
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    오늘 근무 시간
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#E6FAF6" }}
                    >
                      <Clock className="h-6 w-6" style={{ color: "#1FC5A8" }} />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <h3 className="text-3xl mb-1" style={{ color: "#1FC5A8" }}>
                    12
                  </h3>
                  <p className="text-sm text-muted-foreground">잔여 연차</p>
                </div>
              </div>

              {/* Quick Access */}
              <section className="order-1 lg:order-2">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <h2 style={{ color: "#2A4B9B" }}>빠른 메뉴</h2>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                  {quickMenus.map((menu) => (
                    <button
                      key={menu.id}
                      onClick={() => setSelectedMenu(menu.id)}
                      className="bg-white p-5 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all group"
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center relative group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: "#F0F4FB" }}
                        >
                          <menu.icon
                            className="h-6 w-6"
                            style={{ color: "#2A4B9B" }}
                          />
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

              <div className="grid lg:grid-cols-3 gap-4 md:gap-6 order-3">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-4 md:space-y-6">
                  {/* Approval Items */}
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 style={{ color: "#2A4B9B" }}>결재 대기 문서</h3>
                        <p className="text-sm text-muted-foreground">
                          빠른 처리가 필요합니다
                        </p>
                      </div>
                      <Badge
                        className="text-white"
                        style={{ backgroundColor: "#1FC5A8" }}
                      >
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
                              <FileText
                                className="h-5 w-5"
                                style={{ color: "#2A4B9B" }}
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className="text-sm"
                                  style={{ color: "#2A4B9B" }}
                                >
                                  {item.type}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  •
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {item.requester}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {item.date}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-gray-900 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4 md:space-y-6">
                  {/* Today's Schedule */}
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 style={{ color: "#2A4B9B" }}>오늘의 일정</h3>
                        <p className="text-sm text-muted-foreground">
                          2025년 10월 27일
                        </p>
                      </div>
                      <Badge
                        className="text-white"
                        style={{ backgroundColor: "#1FC5A8" }}
                      >
                        7건
                      </Badge>
                    </div>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">
                            10:00
                          </div>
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
                            <span
                              className="text-sm"
                              style={{ color: "#2A4B9B" }}
                            >
                              팀 회의
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            10:00 - 11:00 · 회의실 A
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">
                            14:00
                          </div>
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
                            <span
                              className="text-sm"
                              style={{ color: "#2A4B9B" }}
                            >
                              프로젝트 리뷰
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            14:00 - 15:30 · 온라인
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">
                            16:00
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: "#2A4B9B" }}
                            />
                            <span
                              className="text-sm"
                              style={{ color: "#2A4B9B" }}
                            >
                              1:1 미팅
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            16:00 - 16:30 · 회의실 B
                          </p>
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

                  {/* Recent Activity */}
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="mb-6">
                      <h3 style={{ color: "#2A4B9B" }}>최근 활동</h3>
                      <p className="text-sm text-muted-foreground">
                        실시간 업데이트
                      </p>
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
                                backgroundColor:
                                  notification.type === "결재"
                                    ? "#F0F4FB"
                                    : notification.type === "메일"
                                      ? "#E6FAF6"
                                      : "#FEF3E2",
                              }}
                            >
                              {notification.type === "결재" && (
                                <FileText
                                  className="h-4 w-4"
                                  style={{ color: "#2A4B9B" }}
                                />
                              )}
                              {notification.type === "메일" && (
                                <Mail
                                  className="h-4 w-4"
                                  style={{ color: "#1FC5A8" }}
                                />
                              )}
                              {notification.type === "일정" && (
                                <Calendar
                                  className="h-4 w-4"
                                  style={{ color: "#F59E0B" }}
                                />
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
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
