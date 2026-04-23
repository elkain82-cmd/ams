import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Paperclip,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type VacationEntry = {
  dateKey: string;
  type: string;
  timeOption: "종일" | "시간";
  startHour?: string;
  startMinute?: string;
  duration?: string;
};

export function VacationRequestForm() {
  const [documentType, setDocumentType] =
    useState("휴가신청서");
  const [retention, setRetention] = useState("10년(보존연한)");
  const [approver, setApprover] = useState(
    "황성 (TO 운영 사무관장 투수)",
  );
  const [securityLevel, setSecurityLevel] = useState("B 등급");
  const [reference, setReference] = useState("");

  const [reason, setReason] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(2025, 9),
  ); // 2025년 10월
  const [selectedDates, setSelectedDates] = useState<
    Set<string>
  >(new Set());
  
  const [vacationEntries, setVacationEntries] = useState<VacationEntry[]>([]);

  const handleFileAttach = () => {
    const fileName = "example-document.pdf";
    setAttachments([...attachments, fileName]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
      ),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
      ),
    );
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    // 월요일을 0으로 만들기 (일요일이 6이 되도록)
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const handleDateClick = (dateKey: string) => {
    const newSelected = new Set(selectedDates);
    if (newSelected.has(dateKey)) {
      newSelected.delete(dateKey);
      // Remove from vacation entries
      setVacationEntries(vacationEntries.filter(entry => entry.dateKey !== dateKey));
    } else {
      newSelected.add(dateKey);
      // Add to vacation entries
      setVacationEntries([...vacationEntries, {
        dateKey,
        type: "연차",
        timeOption: "종일",
        startHour: "09",
        startMinute: "00",
        duration: "8"
      }]);
    }
    setSelectedDates(newSelected);
  };
  
  const updateVacationType = (dateKey: string, newType: string) => {
    setVacationEntries(vacationEntries.map(entry => 
      entry.dateKey === dateKey ? { ...entry, type: newType } : entry
    ));
  };
  
  const updateVacationTimeOption = (dateKey: string, newTimeOption: "종일" | "시간") => {
    setVacationEntries(vacationEntries.map(entry => 
      entry.dateKey === dateKey ? { ...entry, timeOption: newTimeOption } : entry
    ));
  };
  
  const removeVacationEntry = (dateKey: string) => {
    const newSelected = new Set(selectedDates);
    newSelected.delete(dateKey);
    setSelectedDates(newSelected);
    setVacationEntries(vacationEntries.filter(entry => entry.dateKey !== dateKey));
  };
  
  const selectAllVacations = () => {
    // 캘린더에 표시된 모든 날짜를 선택
    const allDates: string[] = [];
    for (let i = 0; i < 14; i++) {
      const dateKey = i < 5 ? `2025-10-${27 + i}` : `2025-11-${i - 4}`;
      allDates.push(dateKey);
    }
    setSelectedDates(new Set(allDates));
    setVacationEntries(allDates.map(dateKey => ({
      dateKey,
      type: "연차",
      timeOption: "종일" as const,
      startHour: "09",
      startMinute: "00",
      duration: "8"
    })));
  };
  
  const updateVacationTime = (dateKey: string, field: 'startHour' | 'startMinute' | 'duration', value: string) => {
    setVacationEntries(vacationEntries.map(entry => 
      entry.dateKey === dateKey ? { ...entry, [field]: value } : entry
    ));
  };
  
  const deleteAllVacations = () => {
    setSelectedDates(new Set());
    setVacationEntries([]);
  };
  
  const formatDateKey = (dateKey: string) => {
    const [year, month, day] = dateKey.split('-');
    const date = new Date(parseInt(year), parseInt(month), parseInt(day));
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${year}-${String(parseInt(month) + 1).padStart(2, '0')}-${String(day).padStart(2, '0')} (${weekday})`;
  };

  const renderCalendarMonth = (monthOffset: number) => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth() + monthOffset;
    const date = new Date(year, month);
    const adjustedYear = date.getFullYear();
    const adjustedMonth = date.getMonth();

    const daysInMonth = getDaysInMonth(
      adjustedYear,
      adjustedMonth,
    );
    const firstDay = getFirstDayOfMonth(
      adjustedYear,
      adjustedMonth,
    );

    const days = [];

    // 빈 칸 추가 (이전 달)
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div
          key={`empty-${i}`}
          className="border-r border-b border-gray-300 bg-gray-50"
        ></div>,
      );
    }

    // 실제 날짜 추가
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(
        adjustedYear,
        adjustedMonth,
        day,
      );
      const dayOfWeek = currentDate.getDay();
      const isSaturday = dayOfWeek === 6;
      const isSunday = dayOfWeek === 0;
      const dateKey = `${adjustedYear}-${adjustedMonth}-${day}`;
      const isSelected = selectedDates.has(dateKey);

      days.push(
        <div
          key={day}
          onClick={() => handleDateClick(dateKey)}
          className={`border-r border-b border-gray-300 p-1 text-center cursor-pointer transition-colors ${
            isSelected ? "bg-teal-500" : "hover:bg-teal-50"
          }`}
        >
          <div
            className={`text-xs ${
              isSelected
                ? "text-white"
                : isSaturday
                  ? "text-blue-600"
                  : isSunday
                    ? "text-red-600"
                    : ""
            }`}
          >
            {day}
          </div>
          <div className="text-xs text-gray-500">
            {isSaturday || isSunday ? (
              <span
                className={
                  isSelected
                    ? "text-white"
                    : isSaturday
                      ? "text-blue-600"
                      : "text-red-600"
                }
              >
                {isSaturday ? "휴무일" : "휴일"}
              </span>
            ) : (
              <span className={isSelected ? "text-white" : ""}>
                8시간근
              </span>
            )}
          </div>
        </div>,
      );
    }

    // 남은 칸 채우기
    const totalCells =
      Math.ceil((firstDay + daysInMonth) / 7) * 7;
    for (let i = firstDay + daysInMonth; i < totalCells; i++) {
      days.push(
        <div
          key={`empty-end-${i}`}
          className="border-r border-b border-gray-300 bg-gray-50"
        ></div>,
      );
    }

    return days;
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Action Bar */}
      <div className="flex-shrink-0 border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-1">
          <button className="px-6 py-1.5 bg-teal-500 text-white hover:bg-teal-600 transition-colors text-sm">
            기안
          </button>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 pb-20">
          {/* 기본설정 섹션 */}
          <div className="mb-8">
            <h3 className="mb-4">기본설정</h3>

            <div className="border border-gray-300 inline-block">
              <table
                className="text-sm"
                style={{ tableLayout: "fixed" }}
              >
                <colgroup>
                  <col style={{ width: "120px" }} />
                  <col style={{ width: "200px" }} />
                  <col style={{ width: "120px" }} />
                  <col style={{ width: "220px" }} />
                </colgroup>
                <tbody>
                  <tr>
                    <td className="bg-gray-50 px-3 py-2.5 border-r border-b border-gray-300 whitespace-nowrap">
                      문서 종류
                    </td>
                    <td className="px-3 py-2.5 border-r border-b border-gray-300">
                      {documentType}
                    </td>
                    <td className="bg-gray-50 px-3 py-2.5 border-r border-b border-gray-300 whitespace-nowrap">
                      직급자
                    </td>
                    <td className="px-3 py-2.5 border-b border-gray-300">
                      {approver}
                    </td>
                  </tr>
                  <tr>
                    <td className="bg-gray-50 px-3 py-2.5 border-r border-gray-300 whitespace-nowrap">
                      보존연한
                    </td>
                    <td className="px-3 py-2.5 border-r border-gray-300">
                      {retention}
                    </td>
                    <td className="bg-gray-50 px-3 py-2.5 border-r border-gray-300 whitespace-nowrap">
                      보안 등급
                    </td>
                    <td className="px-3 py-2.5">
                      {securityLevel}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 결재선 섹션 */}
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <h3>결재선</h3>
              <button className="text-sm text-teal-600 hover:underline">
                결재선 설정
              </button>
            </div>

            {/* 결재선 테이블 */}
            <div className="border border-gray-300 overflow-hidden inline-block">
              <table className="text-sm" style={{ tableLayout: "fixed" }}>
                <colgroup>
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                  <col style={{ width: "80px" }} />
                </colgroup>
                <tbody>
                  {/* 첫 번째 행: 신청(rowSpan=3), 팀장, 빈칸들, 차리(rowSpan=3), 빈칸들 */}
                  <tr>
                    <td rowSpan={3} className="px-2 text-center border-r border-b border-gray-300 bg-gray-50 align-middle">
                      신청
                    </td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50">
                      팀장
                    </td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td rowSpan={3} className="px-2 text-center border-r border-b border-gray-300 bg-gray-50 align-middle">
                      처리
                    </td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td className="px-2 py-2 text-center border-r border-b border-gray-300 bg-gray-50"></td>
                    <td className="px-2 py-2 text-center border-b border-gray-300 bg-gray-50"></td>
                  </tr>
                  {/* 두 번째 행: 신청과 병합, 이미지 영역(큰 빈칸들), 차리와 병합, 빈칸들 */}
                  <tr>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-8 text-center border-b border-gray-300"></td>
                  </tr>
                  {/* 세 번째 행: 신청과 병합, 루성수, 빈칸들, 차리와 병합, 빈칸들 */}
                  <tr>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300">류성수</td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-r border-b border-gray-300"></td>
                    <td className="px-2 py-2.5 text-center border-b border-gray-300"></td>
                  </tr>
                  {/* 네 번째 행: 참조 + 입력 필드 */}
                  <tr>
                    <td className="px-2 py-2.5 text-center border-r border-gray-300 bg-gray-50">
                      참조
                    </td>
                    <td colSpan={9} className="px-2 py-2.5 border-gray-300">
                      <Input
                        placeholder="클릭 후, 입력하세요"
                        value={reference}
                        onChange={(e) =>
                          setReference(e.target.value)
                        }
                        className="h-7 text-sm border-gray-300"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 휴가 연차 섹션 */}
          <div className="mb-8">
            <h3 className="mb-4">휴가 현황</h3>

            <div className="mb-4">
              <p className="text-sm text-gray-600">
                잔여 휴가 <span className="text-teal-600">4일 4시간</span> (연차 4일 4시간)
              </p>
              <p className="text-sm text-gray-600">
                아래 캘린더에서 휴가낼 날짜의 일자 또는 휴가선택 영역을 클릭하여 휴가를 신청할 수 있습니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  또는, 사용된 휴가 영역을 클릭하여 이미 신청된 휴가를 취소할 수 있습니다.
                </p>
                <div className="flex gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-gray-300"></div>
                    <span>사용한 휴가</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-teal-500"></div>
                    <span>선택한 날짜</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 캘린더 */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <div className="flex-1 border border-gray-300">
                <div className="grid grid-cols-[80px_repeat(14,1fr)]">
                {/* 월 타이틀 행 */}
                <div className="border-b border-r border-gray-300 bg-gray-50"></div>
                <div className="col-span-7 border-b border-r border-gray-300 bg-gray-50 p-2 text-center text-xs">
                  {currentMonth.getFullYear()}-
                  {String(currentMonth.getMonth() + 1).padStart(2, "0")}
                </div>
                <div className="col-span-7 border-b border-gray-300 bg-gray-50 p-2 text-center text-xs">
                  {new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() + 1,
                  ).getFullYear()}
                  -
                  {String(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() + 1,
                    ).getMonth() + 1,
                  ).padStart(2, "0")}
                </div>

                {/* 일자 행 */}
                <div className="border-b border-r border-gray-300 bg-gray-50 p-2 text-center text-xs">
                  일자
                </div>
                {[
                  { day: "27", weekday: "(월)", isWeekend: false },
                  { day: "28", weekday: "(화)", isWeekend: false },
                  { day: "29", weekday: "(수)", isWeekend: false },
                  { day: "30", weekday: "(목)", isWeekend: false },
                  { day: "31", weekday: "(금)", isWeekend: false },
                  { day: "1", weekday: "(토)", isWeekend: true, isSat: true },
                  { day: "2", weekday: "(일)", isWeekend: true, isSun: true },
                  { day: "3", weekday: "(월)", isWeekend: false },
                  { day: "4", weekday: "(화)", isWeekend: false },
                  { day: "5", weekday: "(수)", isWeekend: false },
                  { day: "6", weekday: "(목)", isWeekend: false },
                  { day: "7", weekday: "(금)", isWeekend: false },
                  { day: "8", weekday: "(토)", isWeekend: true, isSat: true },
                  { day: "9", weekday: "(일)", isWeekend: true, isSun: true },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`border-r border-gray-300 last:border-r-0 border-b p-1 text-center text-xs bg-gray-50 ${
                      item.isSat
                        ? "text-blue-600"
                        : item.isSun
                          ? "text-red-600"
                          : ""
                    }`}
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {item.day}
                    {"\n"}
                    {item.weekday}
                  </div>
                ))}

                {/* 근무계획 행 */}
                <div className="border-b border-r border-gray-300 bg-gray-50 p-2 text-center text-xs">
                  근무계획
                </div>
                {[
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "휴무일",
                  "휴무일",
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "8시출근",
                  "휴무일",
                  "휴가연차",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="border-r border-gray-300 last:border-r-0 border-b p-2 text-center text-xs"
                  >
                    {text}
                  </div>
                ))}

                {/* 휴가선택 행 */}
                <div className="border-r border-gray-300 bg-gray-50 p-2 text-center text-xs">
                  휴가선택
                </div>
                {Array.from({ length: 14 }).map((_, i) => {
                  const dateKey = i < 5 ? `2025-10-${27 + i}` : `2025-11-${i - 4}`;
                  const isSelected = selectedDates.has(dateKey);
                  return (
                    <div
                      key={i}
                      onClick={() => handleDateClick(dateKey)}
                      className={`border-r border-gray-300 last:border-r-0 p-6 cursor-pointer transition-colors ${
                        isSelected ? "bg-teal-500" : "bg-white hover:bg-teal-50"
                      }`}
                    ></div>
                  );
                })}
                </div>
              </div>
              
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            {/* 선택된 휴가 신청 내역 */}
            {vacationEntries.length > 0 && (
              <div className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4>휴가 신청 <span className="text-teal-600">선택항목: {vacationEntries.length}개</span></h4>
                  <button 
                    onClick={deleteAllVacations}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    전체선택삭제
                  </button>
                </div>
                <div className="space-y-3">
                  {vacationEntries.map((entry) => (
                    <div key={entry.dateKey} className="flex items-center gap-4 text-sm">
                      <div className="w-40">
                        {formatDateKey(entry.dateKey)}
                      </div>
                      <Select
                        value={entry.type}
                        onValueChange={(value) => updateVacationType(entry.dateKey, value)}
                      >
                        <SelectTrigger className="w-32 h-8 text-sm bg-white border border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="연차">연차</SelectItem>
                          <SelectItem value="반차">반차</SelectItem>
                          <SelectItem value="병가">병가</SelectItem>
                          <SelectItem value="경조사">경조사</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name={`time-${entry.dateKey}`}
                            checked={entry.timeOption === "종일"}
                            onChange={() => updateVacationTimeOption(entry.dateKey, "종일")}
                            className="w-4 h-4 text-teal-500 border-gray-300 focus:ring-teal-500"
                          />
                          <span>종일</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name={`time-${entry.dateKey}`}
                            checked={entry.timeOption === "시간"}
                            onChange={() => updateVacationTimeOption(entry.dateKey, "시간")}
                            className="w-4 h-4 text-teal-500 border-gray-300 focus:ring-teal-500"
                          />
                          <span>시간</span>
                        </label>
                        {entry.timeOption === "시간" && (
                          <>
                            <Select
                              value={entry.startHour}
                              onValueChange={(value) => updateVacationTime(entry.dateKey, 'startHour', value)}
                            >
                              <SelectTrigger className="w-20 h-8 text-sm bg-white border border-gray-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 24 }, (_, i) => (
                                  <SelectItem key={i} value={String(i).padStart(2, '0')}>
                                    {String(i).padStart(2, '0')}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <span className="text-sm">시</span>
                            <Select
                              value={entry.startMinute}
                              onValueChange={(value) => updateVacationTime(entry.dateKey, 'startMinute', value)}
                            >
                              <SelectTrigger className="w-20 h-8 text-sm bg-white border border-gray-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="00">00</SelectItem>
                                <SelectItem value="30">30</SelectItem>
                              </SelectContent>
                            </Select>
                            <span className="text-sm">분</span>
                            <span className="text-sm text-gray-400">부터</span>
                            <Select
                              value={entry.duration}
                              onValueChange={(value) => updateVacationTime(entry.dateKey, 'duration', value)}
                            >
                              <SelectTrigger className="w-24 h-8 text-sm bg-white border border-gray-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="4">4시간</SelectItem>
                                <SelectItem value="8">8시간</SelectItem>
                              </SelectContent>
                            </Select>
                          </>
                        )}
                      </div>
                      <button
                        onClick={() => removeVacationEntry(entry.dateKey)}
                        className="ml-auto text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 사유 섹션 */}
          <div className="mb-8">
            <h3 className="mb-4">사유</h3>

            <Textarea
              placeholder=""
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-300 focus-visible:ring-1 focus-visible:ring-teal-500 resize-none p-3 text-sm"
              style={{ minHeight: "120px" }}
            />
          </div>

          {/* 첨부 파일 섹션 */}
          <div className="mb-8">
            <h3 className="mb-4">첨부</h3>

            <div className="flex items-center gap-4 mb-3">
              <button className="text-sm text-teal-600 hover:underline">
                파일 업로드
              </button>
              <button className="text-sm text-teal-600 hover:underline">
                클라우드 파일
              </button>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200"
                  >
                    <Paperclip className="h-4 w-4 text-gray-500" />
                    <span className="text-sm flex-1">
                      {file}
                    </span>
                    <button
                      onClick={() => removeAttachment(index)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
