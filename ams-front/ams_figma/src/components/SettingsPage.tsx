import { useState } from "react";
import { ArrowLeft, Plus, Info, GripVertical } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

interface SettingsPageProps {
  onBack?: () => void;
}

// Mock data for calendars
const myCalendars = [
  { id: "1", name: "회사", color: "#10B981", visible: "use" },
  { id: "2", name: "개인", color: "#FBBF24", visible: "use" },
];

const sharedCalendars = [
  { id: "1", name: "한글 ITO", color: "#F87171", visible: "use" },
];

export function SettingsPage({ onBack }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState("basic");
  
  // Basic settings state
  const [startDay, setStartDay] = useState("monday");
  const [weekendDisplay, setWeekendDisplay] = useState("weekend-color");
  const [timeFormat, setTimeFormat] = useState("ampm");
  const [participantRange, setParticipantRange] = useState("all-range");
  const [weekCalendarSetting, setWeekCalendarSetting] = useState("show-schedule");
  const [birthday, setBirthday] = useState("birthday-color");
  const [holidays, setHolidays] = useState("holidays-color");
  const [lunar, setLunar] = useState("lunar-color");

  return (
    <div className="flex-1 bg-white">
      {/* Page Title */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
        )}
        <h1 className="text-lg text-gray-900">환경 설정</h1>
      </div>

      {/* Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 bg-transparent border-b border-gray-100 rounded-none h-auto p-0 w-full justify-start">
            <TabsTrigger
              value="basic"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              기본 설정
            </TabsTrigger>
            <TabsTrigger
              value="calendar"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              캘린더 관리
            </TabsTrigger>
          </TabsList>

          {/* 기본 설정 Tab */}
          <TabsContent value="basic" className="mt-6">
            <div className="space-y-6">
              <h3 className="text-sm text-gray-900">보기 설정</h3>

              {/* Settings Table */}
              <div className="border border-gray-100">
                <div className="grid grid-cols-[150px_1fr] divide-y divide-gray-100">
                  {/* 시작 요일 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center">
                      <p className="text-xs text-black">시작 요일</p>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={startDay} onValueChange={setStartDay} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="monday" id="monday" />
                          <Label htmlFor="monday" className="text-xs text-gray-700 cursor-pointer">
                            월요일
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="sunday" id="sunday" />
                          <Label htmlFor="sunday" className="text-xs text-[#2A4B9B] cursor-pointer">
                            일요일
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 스팟 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center">
                      <p className="text-xs text-black">스팟</p>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={weekendDisplay} onValueChange={setWeekendDisplay} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="weekend-mark" id="weekend-mark" />
                          <Label htmlFor="weekend-mark" className="text-xs text-gray-700 cursor-pointer">
                            주말 미표시
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="weekend-color" id="weekend-color" />
                          <Label htmlFor="weekend-color" className="text-xs text-[#2A4B9B] cursor-pointer">
                            주말 표시
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 시간제 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center">
                      <p className="text-xs text-black">시간제</p>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={timeFormat} onValueChange={setTimeFormat} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="ampm" id="ampm" />
                          <Label htmlFor="ampm" className="text-xs text-[#2A4B9B] cursor-pointer">
                            오전/오후
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="24h" id="24h" />
                          <Label htmlFor="24h" className="text-xs text-gray-700 cursor-pointer">
                            24시간
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 월간보기 설정 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center gap-1">
                      <p className="text-xs text-black">월간보기 설정</p>
                      <Info className="w-3 h-3 text-gray-400" />
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={participantRange} onValueChange={setParticipantRange} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="all-range" id="all-range" />
                          <Label htmlFor="all-range" className="text-xs text-gray-700 cursor-pointer">
                            모든 일정 보기
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="response-only" id="response-only" />
                          <Label htmlFor="response-only" className="text-xs text-[#2A4B9B] cursor-pointer">
                            일정 간략 보기
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 주간/월간 설정 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center gap-1">
                      <p className="text-xs text-black">주간/월간 설정</p>
                      <Info className="w-3 h-3 text-gray-400" />
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={weekCalendarSetting} onValueChange={setWeekCalendarSetting} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="show-schedule" id="show-schedule" />
                          <Label htmlFor="show-schedule" className="text-xs text-gray-700 cursor-pointer">
                            일정 분리하여 보기
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="show-pieces" id="show-pieces" />
                          <Label htmlFor="show-pieces" className="text-xs text-[#2A4B9B] cursor-pointer">
                            일정 겹치게 보기
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 생일 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center gap-1">
                      <p className="text-xs text-black">생일</p>
                      <Info className="w-3 h-3 text-gray-400" />
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={birthday} onValueChange={setBirthday} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="birthday-mark" id="birthday-mark" />
                          <Label htmlFor="birthday-mark" className="text-xs text-gray-700 cursor-pointer">
                            생일자 미표시
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="birthday-color" id="birthday-color" />
                          <Label htmlFor="birthday-color" className="text-xs text-[#2A4B9B] cursor-pointer">
                            생일자 표시
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 공휴일 및 법정기념일 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center">
                      <p className="text-xs text-black">공휴일 및 법정기념일</p>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={holidays} onValueChange={setHolidays} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="holidays-mark" id="holidays-mark" />
                          <Label htmlFor="holidays-mark" className="text-xs text-gray-700 cursor-pointer">
                            공휴일 미표시
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="holidays-color" id="holidays-color" />
                          <Label htmlFor="holidays-color" className="text-xs text-[#2A4B9B] cursor-pointer">
                            공휴일 표시
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 음력 */}
                  <div className="contents">
                    <div className="bg-gray-50 px-4 py-3 flex items-center">
                      <p className="text-xs text-black">음력</p>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <RadioGroup value={lunar} onValueChange={setLunar} className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="lunar-mark" id="lunar-mark" />
                          <Label htmlFor="lunar-mark" className="text-xs text-gray-700 cursor-pointer">
                            음력 미표시
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="lunar-color" id="lunar-color" />
                          <Label htmlFor="lunar-color" className="text-xs text-[#2A4B9B] cursor-pointer">
                            음력 표시
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* 캘린더 관리 Tab */}
          <TabsContent value="calendar" className="mt-6">
            <div className="space-y-8">
              {/* My Calendars Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm text-gray-900">내 캘린더</h3>
                  <button className="text-xs text-[#2A4B9B] hover:underline flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    추가
                  </button>
                </div>

                <div className="border border-gray-100">
                  <div className="bg-gray-50 px-4 py-3">
                    <div className="grid grid-cols-[40px_80px_1fr_200px_100px] gap-4 items-center">
                      <span className="text-xs text-gray-700"></span>
                      <span className="text-xs text-gray-700">이름</span>
                      <span className="text-xs text-gray-700"></span>
                      <span className="text-xs text-gray-700 text-center">캘린더 노출 여부</span>
                      <span className="text-xs text-gray-700 text-center">설정</span>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-gray-100">
                    {myCalendars.map((calendar) => (
                      <div key={calendar.id} className="px-4 py-3">
                        <div className="grid grid-cols-[40px_80px_1fr_200px_100px] gap-4 items-center">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                          </div>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded"
                              style={{ backgroundColor: calendar.color }}
                            />
                            <p className="text-xs text-gray-900">{calendar.name}</p>
                          </div>
                          <div></div>
                          <div className="flex items-center justify-center gap-6">
                            <RadioGroup value={calendar.visible} className="flex gap-6">
                              <div className="flex items-center gap-2">
                                <RadioGroupItem value="use" id={`${calendar.id}-use`} />
                                <Label htmlFor={`${calendar.id}-use`} className="text-xs text-[#2A4B9B] cursor-pointer">
                                  사용
                                </Label>
                              </div>
                              <div className="flex items-center gap-2">
                                <RadioGroupItem value="no-use" id={`${calendar.id}-no-use`} />
                                <Label htmlFor={`${calendar.id}-no-use`} className="text-xs text-gray-700 cursor-pointer">
                                  미사용
                                </Label>
                              </div>
                            </RadioGroup>
                          </div>
                          <div className="text-center">
                            <button className="text-xs text-[#2A4B9B] hover:underline">
                              자세히 보기
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Shared Calendars Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm text-gray-900">공유 캘린더</h3>
                  <button className="text-xs text-[#2A4B9B] hover:underline flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    추가
                  </button>
                </div>

                <div className="border border-gray-100">
                  <div className="bg-gray-50 px-4 py-3">
                    <div className="grid grid-cols-[40px_80px_1fr_200px_100px] gap-4 items-center">
                      <span className="text-xs text-gray-700"></span>
                      <span className="text-xs text-gray-700">이름</span>
                      <span className="text-xs text-gray-700"></span>
                      <span className="text-xs text-gray-700 text-center">캘린더 노출 여부</span>
                      <span className="text-xs text-gray-700 text-center">설정</span>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-gray-100">
                    {sharedCalendars.map((calendar) => (
                      <div key={calendar.id} className="px-4 py-3">
                        <div className="grid grid-cols-[40px_80px_1fr_200px_100px] gap-4 items-center">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                          </div>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded"
                              style={{ backgroundColor: calendar.color }}
                            />
                            <p className="text-xs text-gray-900">{calendar.name}</p>
                          </div>
                          <div></div>
                          <div className="flex items-center justify-center gap-6">
                            <RadioGroup value={calendar.visible} className="flex gap-6">
                              <div className="flex items-center gap-2">
                                <RadioGroupItem value="use" id={`shared-${calendar.id}-use`} />
                                <Label htmlFor={`shared-${calendar.id}-use`} className="text-xs text-[#2A4B9B] cursor-pointer">
                                  사용
                                </Label>
                              </div>
                              <div className="flex items-center gap-2">
                                <RadioGroupItem value="no-use" id={`shared-${calendar.id}-no-use`} />
                                <Label htmlFor={`shared-${calendar.id}-no-use`} className="text-xs text-gray-700 cursor-pointer">
                                  미사용
                                </Label>
                              </div>
                            </RadioGroup>
                          </div>
                          <div className="text-center">
                            <button className="text-xs text-[#2A4B9B] hover:underline">
                              자세히 보기
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
