import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Calendar,
  Clock,
  FileText,
  Users,
  ClipboardList,
  Home,
  BookOpen,
  Settings,
  Bell,
  Grid3x3,
  User,
  ChevronDown,
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { VacationRequestForm } from "./VacationRequestForm";

export function AttendancePage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedSubMenu, setSelectedSubMenu] = useState("myStatus");
  const [showVacationForm, setShowVacationForm] = useState(false);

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

  const formatDate = () => {
    return "2025.11.11";
  };

  const leaveData = [
    {
      type: "휴가",
      name: "홍길동",
      status: "연차",
      startDate: "2025-09-16",
      endDate: "2022-05-16",
      days: "0.5",
    },
  ];

  const annualLeaveData = [
    {
      crateDate : "2025-02-28",
      name: "홍길동",
      type: "연차",
      startDate: "2025-03-01",
      endDate: "2026-02-28",
      total: "16",
    },
  ];

  const menuItems = [
    { id: "myStatus", label: "내 근태 현황", icon: Clock },
    { id: "myLeave", label: "내 연차 내역", icon: Calendar },
    { id: "mySchedule", label: "내 연차일정", icon: Calendar },

  ];

  // 서브메뉴 클릭 핸들러
  const handleSubMenuClick = (menuId: string) => {
    setSelectedSubMenu(menuId);
    setShowVacationForm(false);
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Sidebar - Sub Menu */}
      <div className="w-56 border-r border-gray-100 bg-white">
        {/* Title with Icon */}
        <div className="flex items-center gap-2 py-4 px-6">
          <Clock className="h-4 w-4" style={{ color: "#2A4B9B" }} />
          <h2 className="text-sm" style={{ color: "#2A4B9B" }}>
            근태/휴가
          </h2>
        </div>

        {/* Separator */}
        <div className="px-4 mb-2">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Sub Menu Items */}
        <div className="p-4">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSubMenuClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                  selectedSubMenu === item.id
                    ? "bg-blue-50"
                    : "hover:bg-gray-50"
                }`}
                style={
                  selectedSubMenu === item.id
                    ? { backgroundColor: "#F0F4FB" }
                    : {}
                }
              >
                <div className="flex items-center gap-2">
                  <item.icon
                    className="h-4 w-4"
                    style={{
                      color: selectedSubMenu === item.id ? "#2A4B9B" : "#6B7280",
                    }}
                  />
                  <span
                    className="text-sm"
                    style={{
                      color: selectedSubMenu === item.id ? "#2A4B9B" : "#374151",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white overflow-auto">{showVacationForm ? (
          <VacationRequestForm />
        ) : (
          <div>
        <div className="p-6">
          {/* Top Stats Section */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Clock Card */}
            <Card className="p-6 border-gray-200">
              <div className="text-xs text-gray-400 mb-2">{formatDate()}(화)</div>
              <div className="text-5xl mb-6">{formatTime(currentTime)}</div>
              
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">출근시각</span>
                  <span>08:02</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">퇴근시각</span>
                  <span>미등록</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">주당 누적 근무시간</span>
                  <span>5h 25m 57s</span>
                </div>
              </div>

              <div className="flex justify-center gap-2">
                <button className="px-6 py-1.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
                  출근기록
                </button>
                <button className="px-6 py-1.5 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors text-sm">
                  퇴근기록
                </button>
              </div>
            </Card>

            {/* User Info Card */}
            <Card className="p-6 border-2 border-teal-400">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gray-200">
                    <User className="h-6 w-6" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm">홍길동 님</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center mb-3">
                <div>
                  <div className="text-xs text-gray-500 mb-1">일반 연차</div>
                  <div className="text-sm">16</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">병가 연차</div>
                  <div className="text-sm">0</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">기본 연차</div>
                  <div className="text-sm">0</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">초과 연차</div>
                  <div className="text-sm">0</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-xs text-gray-500 mb-1">휴일</div>
                  <div className="text-sm text-teal-600">16</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">사용 연차</div>
                  <div className="text-sm text-teal-600">3.5</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">연차 연차</div>
                  <div className="text-sm text-teal-600">12.5</div>
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <button 
                  onClick={() => setShowVacationForm(true)}
                  className="px-8 py-1.5 border-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors text-sm"
                >
                  휴가신청
                </button>
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base">휴가관리</h2>
                <div className="flex items-center gap-2">
                  <select className="text-sm border border-gray-300 rounded px-2 py-1">
                    <option>2024.03.01 - 2025.02.28</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* 사용내역 Table */}
              <div className="mb-6">
                <h3 className="text-sm mb-4">사용내역</h3>
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-[12%]">이름</TableHead>
                      <TableHead className="w-[15%]">휴가유형</TableHead>
                      <TableHead className="w-[35%]">휴가 사용기간</TableHead>
                      <TableHead className="w-[13%]">사용 연차</TableHead>
                      <TableHead className="w-[25%]">내용</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="w-[12%]">{item.name}</TableCell>
                        <TableCell className="w-[15%]">{item.status}</TableCell>
                        <TableCell className="w-[35%]">
                          {item.startDate} ~ {item.endDate}
                        </TableCell>
                        <TableCell className="w-[13%]">{item.days}</TableCell>
                        <TableCell className="w-[25%]"></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* 생성내역 Table */}
              <div>
                <h3 className="text-sm mb-4">생성내역</h3>
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-[12%]">생성일</TableHead>
                      <TableHead className="w-[15%]">유형</TableHead>
                      <TableHead className="w-[35%]">사용가능 기간</TableHead>
                      <TableHead className="w-[13%]">생성일수</TableHead>
                      <TableHead className="w-[25%]">내용</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {annualLeaveData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="w-[12%]">{item.crateDate}</TableCell>
                        <TableCell className="w-[15%]">{item.type}</TableCell>
                        <TableCell className="w-[35%]">
                          {item.startDate} ~ {item.endDate}
                        </TableCell>
                        <TableCell className="w-[13%]">{item.total}</TableCell>
                        <TableCell className="w-[25%]"></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
        </div>
        )}
      </div>
    </div>
  );
}
