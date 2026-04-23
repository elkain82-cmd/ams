import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  CalendarDays,
  CalendarCheck,
  Star,
  Trash2,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { AddScheduleDialog } from "./AddScheduleDialog";
import { TrashPage } from "./TrashPage";
import { SettingsPage } from "./SettingsPage";

const daysOfWeek = ["일", "월", "화", "수", "목", "금", "토"];

const monthDays = [
  [null, null, null, null, null, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
];

const miniCalendarDays = [
  [null, null, null, null, null, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
];

const events = [
  { date: 2, title: "산호날", time: "", color: "bg-amber-700", textColor: "text-white" },
  { date: 9, title: "종", time: "09:00", color: "bg-gray-300", textColor: "text-gray-700" },
  { date: 16, title: "종", time: "05:22", color: "bg-red-400", textColor: "text-white" },
  { date: 23, title: "종", time: "10:04", color: "bg-orange-400", textColor: "text-white" },
  { date: 30, title: "종", time: "16:11", color: "bg-orange-400", textColor: "text-white" },
];

// Generate hours array (0-23)
const hours = Array.from({ length: 24 }, (_, i) => i);

// Week dates for week view (Nov 9-15)
const weekDates = [
  { date: 9, day: "일" },
  { date: 10, day: "월" },
  { date: 11, day: "화" },
  { date: 12, day: "수" },
  { date: 13, day: "목" },
  { date: 14, day: "금" },
  { date: 15, day: "토" },
];

export function SchedulePage() {
  const [currentMonth, setCurrentMonth] = useState("2025년 11월");
  const [selectedDate, setSelectedDate] = useState(1);
  const [viewType, setViewType] = useState<"month" | "week" | "day">("month");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [clickedDate, setClickedDate] = useState<Date | undefined>(undefined);
  const [showTrash, setShowTrash] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState("all-calendar");
  /** Figma mock: sidebar calendars without API */
  const [sidebarCalendars, setSidebarCalendars] = useState<
    { id: string; name: string; color: string; visible: boolean }[]
  >([]);

  const handleFigmaCreateCalendar = () => {
    const name = window.prompt("새 캘린더 이름을 입력하세요.");
    if (!name?.trim()) return;
    const colors = ["#EF4444", "#22C55E", "#EAB308", "#3B82F6", "#A855F7", "#6B7280"];
    setSidebarCalendars((prev) => [
      ...prev,
      {
        id: `figma-${Date.now()}`,
        name: name.trim(),
        color: colors[prev.length % colors.length],
        visible: true,
      },
    ]);
  };

  // Update current time every minute for day view
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Format time for display
  const formatHour = (hour: number) => {
    const period = hour < 12 ? "오전" : "오후";
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${period} ${displayHour.toString().padStart(2, "0")}:00`;
  };

  // Get current time position for red line
  const getCurrentTimePosition = () => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    return ((hours * 60 + minutes) / 1440) * 100; // percentage of day
  };

  // Handle date click to open dialog
  const handleDateClick = (day: number) => {
    const newDate = new Date(2025, 10, day); // November 2025
    setClickedDate(newDate);
    setIsAddDialogOpen(true);
  };

  // Render month view
  const renderMonthView = () => (
    <>
      {/* Month Navigation */}
      <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-center gap-4">
        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <span className="text-gray-900 min-w-[120px] text-center">{currentMonth}</span>
        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="border border-gray-100">
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 bg-gray-50">
            {daysOfWeek.map((day, index) => (
              <div
                key={day}
                className={`border-r border-gray-100 last:border-r-0 px-3 py-2 text-center text-xs ${
                  index === 0 ? "text-red-500" : index === 6 ? "text-blue-500" : "text-gray-700"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 auto-rows-fr">
            {monthDays.map((week, weekIndex) =>
              week.map((day, dayIndex) => {
                const dayEvents = day ? events.filter((e) => e.date === day) : [];
                return (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className="border-r border-b border-gray-100 last:border-r-0 p-2 min-h-[100px] bg-white hover:bg-gray-50 cursor-pointer"
                    onClick={() => day && handleDateClick(day)}
                  >
                    {day && (
                      <>
                        <div
                          className={`text-xs mb-1 ${
                            dayIndex === 0
                              ? "text-red-500"
                              : dayIndex === 6
                              ? "text-blue-500"
                              : "text-gray-700"
                          }`}
                        >
                          {day}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.map((event, eventIndex) => (
                            <div
                              key={eventIndex}
                              className={`${event.color} ${event.textColor} px-1.5 py-0.5 rounded text-xs truncate`}
                            >
                              {event.time && <span>{event.time} </span>}
                              {event.title}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </>
  );

  // Render week view
  const renderWeekView = () => (
    <>
      {/* Week Navigation */}
      <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-center gap-4">
        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <span className="text-gray-900 min-w-[200px] text-center">2025년 11월 9일 ~ 15일</span>
        <button className="p-1 hover:bg-gray-100 rounded">
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Week Calendar Grid */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[900px]">
          {/* Week Header */}
          <div className="sticky top-0 bg-white z-10 border-b border-gray-100">
            <div className="flex">
              <div className="w-20 flex-shrink-0 border-r border-gray-100"></div>
              {weekDates.map((item, index) => (
                <div
                  key={item.date}
                  className="flex-1 border-r border-gray-100 last:border-r-0 px-3 py-3 text-center"
                >
                  <div className={`text-xs ${index === 0 ? "text-red-500" : index === 6 ? "text-blue-500" : "text-gray-700"}`}>
                    {item.date} {item.day}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Day Section */}
          <div className="flex border-b border-gray-100 bg-gray-50">
            <div className="w-20 flex-shrink-0 border-r border-gray-100 px-2 py-2">
              <span className="text-xs text-gray-600">종일</span>
            </div>
            {weekDates.map((item) => (
              <div
                key={`allday-${item.date}`}
                className="flex-1 border-r border-gray-100 last:border-r-0 p-2 min-h-[40px] bg-white cursor-pointer hover:bg-gray-50"
                onClick={() => handleDateClick(item.date)}
              ></div>
            ))}
          </div>

          {/* Time Grid */}
          <div className="relative">
            {hours.map((hour) => (
              <div key={hour} className="flex border-b border-gray-100">
                <div className="w-20 flex-shrink-0 border-r border-gray-100 px-2 py-2">
                  <span className="text-xs text-gray-600">{formatHour(hour)}</span>
                </div>
                {weekDates.map((item) => (
                  <div
                    key={`${hour}-${item.date}`}
                    className="flex-1 border-r border-gray-100 last:border-r-0 min-h-[48px] hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleDateClick(item.date)}
                  ></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  // Render day view
  const renderDayView = () => {
    const currentHour = currentTime.getHours();
    const currentMinute = currentTime.getMinutes();
    
    return (
      <>
        {/* Day Navigation */}
        <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-center gap-4">
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <span className="text-gray-900 min-w-[200px] text-center">2025년 11월 10일</span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Day Calendar Grid */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-[600px]">
            {/* Day Header */}
            <div className="sticky top-0 bg-white z-10 border-b border-gray-100">
              <div className="flex">
                <div className="w-20 flex-shrink-0 border-r border-gray-100"></div>
                <div className="flex-1 px-6 py-3">
                  <div className="text-xs text-gray-700">
                    <span className="text-2xl mr-2">10</span>
                    <span>월 목 {currentHour.toString().padStart(2, "0")}:{currentMinute.toString().padStart(2, "0")}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* All Day Section */}
            <div className="flex border-b border-gray-100 bg-gray-50">
              <div className="w-20 flex-shrink-0 border-r border-gray-100 px-2 py-2">
                <span className="text-xs text-gray-600">종일</span>
              </div>
              <div className="flex-1 p-2 min-h-[40px] bg-white cursor-pointer hover:bg-gray-50" onClick={() => handleDateClick(10)}></div>
            </div>

            {/* Time Grid */}
            <div className="relative">
              {hours.map((hour) => (
                <div key={hour} className="flex border-b border-gray-100">
                  <div className="w-20 flex-shrink-0 border-r border-gray-100 px-2 py-2">
                    <span className="text-xs text-gray-600">{formatHour(hour)}</span>
                  </div>
                  <div className="flex-1 min-h-[48px] hover:bg-gray-50 relative cursor-pointer" onClick={() => handleDateClick(10)}></div>
                </div>
              ))}
              
              {/* Current Time Red Line */}
              <div 
                className="absolute left-20 right-0 h-0.5 bg-red-500 z-20"
                style={{ 
                  top: `${((currentHour * 60 + currentMinute) / 1440) * (hours.length * 48) + 40}px` // 40px offset for header
                }}
              >
                <div className="absolute -left-1 -top-1 w-2 h-2 bg-red-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <div className="w-64 border-r border-gray-100 p-4 overflow-y-auto">
        {/* Add Schedule Button */}
        <Button 
          className="w-full h-10 mb-6 text-sm"
          style={{ backgroundColor: "#2A4B9B" }}
          onClick={() => {
            setClickedDate(new Date());
            setIsAddDialogOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          일정 추가
        </Button>

        {/* Mini Calendar */}
        <div className="mb-6">
          <div className="text-sm text-gray-900 mb-3">2025년 11월</div>
          <div className="bg-white">
            <div className="grid grid-cols-7 gap-1 mb-1">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className={`text-center text-xs py-1 ${
                    day === "일" ? "text-red-500" : day === "토" ? "text-blue-500" : "text-gray-600"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="space-y-0.5">
              {miniCalendarDays.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-cols-7 gap-1">
                  {week.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`text-center text-xs py-1 cursor-pointer ${
                        day
                          ? day === selectedDate
                            ? "bg-blue-500 text-white rounded"
                            : dayIndex === 0
                            ? "text-red-500 hover:bg-gray-100 rounded"
                            : dayIndex === 6
                            ? "text-blue-500 hover:bg-gray-100 rounded"
                            : "text-gray-700 hover:bg-gray-100 rounded"
                          : ""
                      }`}
                      onClick={() => day && setSelectedDate(day)}
                    >
                      {day || ""}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Calendars - First Group */}
        <div className="mb-4 space-y-2">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
            onClick={() => {
              setActiveSubMenu("all-calendar");
              setShowTrash(false);
              setShowSettings(false);
            }}
          >
            <CalendarDays className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">전체 캘린더</span>
          </div>
          <div 
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
            onClick={() => {
              setActiveSubMenu("selected-calendar");
              setShowTrash(false);
              setShowSettings(false);
            }}
          >
            <CalendarCheck className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">선택 캘린더</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
            <Star className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">모든 중요 일정</span>
          </div>
        </div>

        {/* My Calendars - Second Group (same pattern as main SchedulePage) */}
        <div className="mb-4">
          <div className="group mb-2 flex items-center justify-between gap-2 rounded-md px-1 py-1 hover:bg-gray-50/80">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <ChevronDown className="h-4 w-4 shrink-0 text-gray-500" aria-hidden />
              <span className="text-xs font-medium text-[#2A4B9B]">내 캘린더</span>
            </div>
            <div className="flex shrink-0 items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-gray-100 text-gray-700 opacity-100 shadow-sm transition-all hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A4B9B]/30 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                    aria-label="캘린더 만들기"
                    onClick={handleFigmaCreateCalendar}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  sideOffset={6}
                  className="border-0 bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-white"
                >
                  캘린더 만들기
                </TooltipContent>
              </Tooltip>
              <button
                type="button"
                className="flex h-7 w-7 items-center justify-center rounded-md text-gray-600 opacity-100 transition-opacity hover:bg-gray-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                aria-label="환경 설정"
                onClick={() => {
                  setShowTrash(false);
                  setShowSettings(true);
                }}
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="ml-6 space-y-2">
            {sidebarCalendars.length === 0 ? (
              <p className="text-xs leading-relaxed text-gray-600">
                아직 캘린더가 없습니다. &quot;내 캘린더&quot; 줄에 마우스를 올리면{" "}
                <span className="font-semibold text-[#2A4B9B]">+</span>로 만들 수 있습니다.
              </p>
            ) : (
              sidebarCalendars.map((c) => (
                <div key={c.id} className="flex min-w-0 items-center gap-2">
                  <Checkbox
                    id={`figma-cal-${c.id}`}
                    className="h-4 w-4 shrink-0"
                    checked={c.visible}
                    onCheckedChange={(v) =>
                      setSidebarCalendars((prev) =>
                        prev.map((x) => (x.id === c.id ? { ...x, visible: v === true } : x)),
                      )
                    }
                  />
                  <div
                    className="h-3 w-3 shrink-0 rounded-sm"
                    style={{ backgroundColor: c.color }}
                    aria-hidden
                  />
                  <Label
                    htmlFor={`figma-cal-${c.id}`}
                    className="min-w-0 flex-1 cursor-pointer truncate text-xs text-gray-700"
                  >
                    {c.name}
                  </Label>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Shared Calendar */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <ChevronRight className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">공유 캘린더</span>
          </div>
          <div className="ml-6 space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox id="hanja" className="h-4 w-4" />
              <Label htmlFor="hanja" className="text-xs text-gray-700 cursor-pointer">
                운영팀
              </Label>
            </div>
          </div>
        </div>

        {/* Vacation ITO */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <ChevronRight className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">휴가 ITO</span>
          </div>
        </div>

        {/* Vacation Section */}
        <div className="mb-4 space-y-2">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
            onClick={() => setShowTrash(true)}
          >
            <Trash2 className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">휴지통</span>
          </div>
          <div 
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
            onClick={() => setShowSettings(true)}
          >
            <Settings className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">환경 설정</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
            <ShieldCheck className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">관리자 메뉴</span>
          </div>
        </div>
      </div>

      {/* Main Calendar Area or Trash Page or Settings Page */}
      {showTrash ? (
        <TrashPage onBack={() => setShowTrash(false)} />
      ) : showSettings ? (
        <SettingsPage onBack={() => setShowSettings(false)} />
      ) : (
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Select defaultValue="advanced">
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="advanced">고급</SelectItem>
                <SelectItem value="basic">기본</SelectItem>
              </SelectContent>
            </Select>

            <Select value={viewType} onValueChange={(value: "month" | "week" | "day") => setViewType(value)}>
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">월간달력</SelectItem>
                <SelectItem value="week">주간달력</SelectItem>
                <SelectItem value="day">일간달력</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <Input
                placeholder="일정 검색"
                className="h-8 pl-8 w-48 text-xs"
              />
            </div>
            <Button className="h-8 px-4 text-xs bg-white border border-gray-300 text-gray-700 hover:bg-gray-50">
              오늘
            </Button>
          </div>
        </div>

        {/* Render appropriate view based on viewType */}
        {viewType === "month" && renderMonthView()}
        {viewType === "week" && renderWeekView()}
        {viewType === "day" && renderDayView()}
      </div>
      )}

      {/* Add Schedule Dialog */}
      <AddScheduleDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        selectedDate={clickedDate}
      />
    </div>
  );
}