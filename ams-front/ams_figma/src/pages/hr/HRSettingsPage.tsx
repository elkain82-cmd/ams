import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Star } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Checkbox } from "../../components/ui/checkbox";

export function HRSettingsPage() {
  const [activeSettingsTab, setActiveSettingsTab] = useState("work-code");
  const [workCodeType, setWorkCodeType] = useState("model");
  const [leaveAccrualType, setLeaveAccrualType] = useState("annual");
  const [leaveExtraYear, setLeaveExtraYear] = useState("not-use");
  const [notificationManager, setNotificationManager] = useState("department");
  const [timeDisplayUnit, setTimeDisplayUnit] = useState("minute");
  const [pcAutoAttendance, setPcAutoAttendance] = useState("not-use");

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-6">인사설정관리</h1>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-100">
          <button
            onClick={() => setActiveSettingsTab("work-code")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "work-code"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            근무
          </button>
          <button
            onClick={() => setActiveSettingsTab("leave")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "leave"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            휴가
          </button>
          <button
            onClick={() => setActiveSettingsTab("schedule")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "schedule"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            근무체크
          </button>
          <button
            onClick={() => setActiveSettingsTab("holiday")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "holiday"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            일일근무규칙
          </button>
          <button
            onClick={() => setActiveSettingsTab("settings")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "settings"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            재택출퇴근
          </button>
          <button
            onClick={() => setActiveSettingsTab("notification")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "notification"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            급여
          </button>
          <button
            onClick={() => setActiveSettingsTab("external-work")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "external-work"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            전자계약
          </button>
          <button
            onClick={() => setActiveSettingsTab("certificate")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "certificate"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            증명서
          </button>
          <button
            onClick={() => setActiveSettingsTab("away-management")}
            className={`px-4 py-2 text-sm ${
              activeSettingsTab === "away-management"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            이석관리
          </button>
        </div>
      </div>

      {activeSettingsTab === "work-code" && (
        <div className="max-w-6xl">
          {/* Work Code Type Selector */}
          <div className="mb-6">
            <h3 className="text-sm text-gray-900 mb-3">근무코드 사용 여부</h3>
            <RadioGroup value={workCodeType} onValueChange={setWorkCodeType} className="flex gap-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="seoul" id="work-seoul" className="h-4 w-4" />
                <Label htmlFor="work-seoul" className="text-xs text-gray-700 cursor-pointer">
                  사용
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="model" id="work-model" className="h-4 w-4" />
                <Label htmlFor="work-model" className="text-xs text-gray-700 cursor-pointer">
                  사용 안 함
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Work Code Settings */}
          <div className="mb-6">
            <h3 className="text-sm text-gray-900 mb-3">근무상태 관리</h3>
            
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">업무, 외출, 외근 등의 근무상태를 생성하고, 근무시간 포함 여부를 설정하세요. 근무상태의 근무시간 포함 여부에 따라 일별 근무시간에서 제외되거나 추가됩니다. </p>
              <p className="text-xs">사용자가 [내 근무현황] 페이지에서 현재의 근무상태를 체크할 수 있습니다.</p>
            </div>

            <div className="mb-4">
              <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                + 근무상태 추가
              </button>
            </div>

            {/* Work Code Table */}
            <div className="border border-gray-100 overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무상태</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무시간 포함 여부</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">사용여부</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정 / 삭제</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { code: "개인외출", standard: "미포함", use: "사용", editable: true },
                      { code: "외근", standard: "포함", use: "사용", editable: true },
                      { code: "공외출", standard: "포함", use: "사용", editable: true },
                      { code: "반차", standard: "포함", use: "사용", editable: true },
                      { code: "연차", standard: "포함", use: "사용", editable: true },
                      { code: "공가", standard: "포함", use: "사용", editable: true },
                      { code: "경조사", standard: "포함", use: "사용", editable: true },
                    ].map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.code}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.standard}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use}</td>
                        <td className="px-3 py-2 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                              수정
                            </Button>
                            <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                              삭제
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Additional Settings */}
          <div className="mb-6">
            <h3 className="text-sm text-gray-900 mb-3">회사 휴(무)일 설정</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Checkbox id="flexible-schedule" />
                <Label htmlFor="flexible-schedule" className="text-xs text-gray-700 cursor-pointer">
                  공휴일(일요일제외)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="substitute-work" />
                <Label htmlFor="substitute-work" className="text-xs text-gray-700 cursor-pointer">
                  대체공휴일
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="work-time-calc" />
                <Label htmlFor="work-time-calc" className="text-xs text-gray-700 cursor-pointer">
                  근로자의 날(5/1)
                </Label>
              </div>
            </div>
            <div className="mt-4">
              <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                + 휴일 추가
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="mb-8">
            <h3 className="text-sm text-gray-900 mb-4">알림 기본 설정</h3>
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">근로형태 페이지에서 설정한 초과근무알림에 대한 발송 대상을 설정합니다.</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Checkbox id="notification-resign" defaultChecked />
                <Label htmlFor="notification-resign" className="text-xs text-gray-700 cursor-pointer">
                  본인 사용자
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="notification-manager" defaultChecked />
                <Label htmlFor="notification-manager" className="text-xs text-gray-700 cursor-pointer">
                  근무관리자
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="notification-dept" defaultChecked />
                <Label htmlFor="notification-dept" className="text-xs text-gray-700 cursor-pointer">
                  조직장
                </Label>
              </div>
            </div>

            <div className="mt-4 bg-gray-50 p-4 rounded space-y-3">
              <RadioGroup value={notificationManager} onValueChange={setNotificationManager}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="department" id="manager-dept" />
                  <Label htmlFor="manager-dept" className="text-xs text-gray-700 cursor-pointer">
                    소속조직장까지
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="parent" id="manager-parent" />
                  <Label htmlFor="manager-parent" className="text-xs text-gray-700 cursor-pointer">
                    상위조직장까지
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Checkbox id="notification-personal" />
              <Label htmlFor="notification-personal" className="text-xs text-gray-700 cursor-pointer">
                인사관리자
              </Label>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>

          {/* Work Time Overlap Detection */}
          <div className="mb-8">
            <h3 className="text-sm text-gray-900 mb-4">근무시간 출력 단위</h3>
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">근무현황에 표시될 근무시간의 표시 단위를 선택할 수 있습니다. 근무 누적시간에도 선택한 표시단위가 출력됩니다.</p>
              <p className="text-xs">예) 초단위까지 : 8시간 10분 30초 , 분단위까지 : 8시간 10분</p>
            </div>

            <RadioGroup value={timeDisplayUnit} onValueChange={setTimeDisplayUnit}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="hour" id="time-hour" />
                <Label htmlFor="time-hour" className="text-xs text-gray-700 cursor-pointer">
                  조 단위까지 표시
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="minute" id="time-minute" />
                <Label htmlFor="time-minute" className="text-xs text-gray-700 cursor-pointer">
                  분 단위까지 표시
                </Label>
              </div>
            </RadioGroup>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>

          {/* PC Auto Attendance */}
          <div className="mb-8">
            <h3 className="text-sm text-gray-900 mb-4">PC 자동종료 기능</h3>
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">사용자별 계획된 퇴근시간을 기준으로, 근무시간 종료 후 설정에 따라 사용자의 PC를 자동으로 종료하는 기능입니다</p>
              <p className="text-xs">-  PC자동 종료 기능은 사용자가 하이웍스 메신저를 설치하고, 메신저에 로그인되었을 때에만 동작합니다.</p>
              <p className="text-xs">- PC자동 출충 기능은 (메신저간 PC 전원 상태간 출근 종료를 후측하여, 관리 여때 자체로 발생하는 PC각 자동으로 종복하는 기능입니다.</p>
              <p className="text-xs">- PC자동 종료 기능을 [사용]으로 설정하면 사용자의 근무 종료시간과 설정에 따라 PC가 자동으로 종료됩니다. 유의하여 설정하세요.</p>
              <p className="text-xs">- 근로형태가 선택적 근로시간제인 경우, 퇴근시간이 특정되지 않기 때문에 PC자동종료 기능을 사용할 수 없습니다.</p>
            </div>

            <RadioGroup value={pcAutoAttendance} onValueChange={setPcAutoAttendance}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="use" id="pc-use" />
                <Label htmlFor="pc-use" className="text-xs text-gray-700 cursor-pointer">
                  사용
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="not-use" id="pc-not-use" />
                <Label htmlFor="pc-not-use" className="text-xs text-gray-700 cursor-pointer">
                  사용 안 함
                </Label>
              </div>
            </RadioGroup>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "leave" && (
        <div className="max-w-6xl space-y-8">
          {/* Leave Accrual Management */}
          <div>
            <h3 className="text-sm text-gray-900 mb-4">휴가 생성 조건</h3>
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">- 설정한 휴가 생성 기준으로 매년 생성일자(회계연도 기준) 또는 사용자 입사일(입사일 기준)에 휴가가 자동 생성됩니다.</p>
              <p className="text-xs">- 조직에 속하지 않거나 입사일이 없는 사용자는 휴가가 생성되지 않습니다.</p>
              <p className="text-xs">- 사용하던 휴가 생성 기준을 변경 적용하는 경우, 기존 휴가 데이터는 초기화됩니다. (기존 휴가 생성분 삭제 및 새 기준에 맞추어 재생성)</p>
              <p className="text-xs">- 적용 전 입력한 휴가 생성 조건에 따라 생성될 전직원 생성 예정휴가를 다운로드받아보실 수 있습니다.</p>
            </div>

            <RadioGroup value={leaveAccrualType} onValueChange={setLeaveAccrualType} className="mb-6">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="annual" id="leave-annual" />
                <Label htmlFor="leave-annual" className="text-xs text-gray-700 cursor-pointer">
                  회계일 기준
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="hire-date" id="leave-hire-date" />
                <Label htmlFor="leave-hire-date" className="text-xs text-gray-700 cursor-pointer">
                  입사일 기준
                </Label>
              </div>
            </RadioGroup>

            <div className="mb-6">
              <Label className="text-xs text-gray-700 mb-2 block">회계일</Label>
              <Select defaultValue="jan-1">
                <SelectTrigger className="h-8 w-64 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jan-1">매년 1월 ~ 1일</SelectItem>
                  <SelectItem value="apr-1">매년 4월 ~ 1일</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Leave Days */}
            <div className="mb-6 bg-gray-50 p-4 rounded">
              <h4 className="text-xs text-gray-900 mb-3">연차별 휴가일수</h4>
              <div className="mb-4">
                <button className="text-xs text-blue-600 hover:underline">전직원 생성 예정 휴가 다운로드</button>
              </div>
              <div className="grid grid-cols-6 gap-x-8 gap-y-3 mb-4">
                <div className="flex items-center gap-2">
                  <Label className="text-xs text-gray-700 whitespace-nowrap w-12">입사</Label>
                  <Input type="number" defaultValue="1" className="h-7 w-16 text-xs" />
                </div>
                {Array.from({ length: 25 }, (_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Label className="text-xs text-gray-700 whitespace-nowrap w-12">{i + 1}년차</Label>
                    <Input type="number" defaultValue={i < 2 ? (i + 1).toString() : "15"} className="h-7 w-16 text-xs" />
                  </div>
                ))}
              </div>
            </div>

            {/* Extra First Year Leave */}
            <div className="mb-6">
              <h4 className="text-xs text-gray-900 mb-3">1년차 휴가 자동 생성 설정</h4>
              <div className="mb-4 text-black space-y-2">
                <p className="text-xs">근로한 기간이 1년 미만인 근로자에게 입사일을 기준으로 1년간 매달 하루의 휴가를 생성합니다. </p>
                <p className="text-xs">1년차 휴가(월차)는 입사일을 기준으로 1년간 사용할 수 있으며, 사용기간 만료 후 자동으로 마이너스 처리됩니다.</p>
              </div>
              <RadioGroup value={leaveExtraYear} onValueChange={setLeaveExtraYear} className="mb-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="use" id="extra-use" />
                  <Label htmlFor="extra-use" className="text-xs text-gray-700 cursor-pointer">
                    사용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-use" id="extra-not-use" />
                  <Label htmlFor="extra-not-use" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                  저장
                </Button>
              </div>
            </div>
          </div>

          <div>
            {/* Other Settings */}
            <div className="mb-6">
              <h4 className="text-xs text-gray-900 mb-4">기타 설정</h4>
              
              {/* 휴가 이월 설정 */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs text-gray-700">- 휴가 이월 설정 :</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Checkbox id="annual-carry" />
                    <Label htmlFor="annual-carry" className="text-xs text-gray-700 cursor-pointer">
                      연차휴가 이월
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="reward-carry" />
                    <Label htmlFor="reward-carry" className="text-xs text-gray-700 cursor-pointer">
                      포상휴가 이월
                    </Label>
                  </div>
                </div>
              </div>

              {/* 마이너스 휴가사용 */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs text-gray-700">- 마이너스 휴가사용 :</span>
                <RadioGroup defaultValue="not-use" className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="use" id="minus-use" />
                    <Label htmlFor="minus-use" className="text-xs text-gray-700 cursor-pointer">
                      사용
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="not-use" id="minus-not-use" />
                    <Label htmlFor="minus-not-use" className="text-xs text-gray-700 cursor-pointer">
                      사용 안 함
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* 휴가캘린더 출력옵션 */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs text-gray-700">- 휴가캘린더 출력옵션 :</span>
                <Select defaultValue="use">
                  <SelectTrigger className="h-8 w-48 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="use">휴가캘린더 사용</SelectItem>
                    <SelectItem value="not-use">휴가캘린더 사용 안 함</SelectItem>
                  </SelectContent>
                </Select>
                <RadioGroup defaultValue="all" className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="complete" id="print-complete" />
                    <Label htmlFor="print-complete" className="text-xs text-gray-700 cursor-pointer">
                      결재 완료된 휴가만 출력
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="print-all" />
                    <Label htmlFor="print-all" className="text-xs text-gray-700 cursor-pointer">
                      결재 진행+완료된 휴가 모두 출력
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Leave Types */}
          <div>
            <h3 className="text-sm text-gray-900 mb-4">휴가 종류</h3>
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">휴가 종류를 생성하고, 연차에서 차감할지 여부를 선택하세요. 또한, 휴가 종류별로 시간제 휴가 사용여부와 최소단위를 선택할 수 있습니다.</p>
              <p className="text-xs">휴가 종류의 설정을 변경하는 경우, 저장 후 휴가 신청부터 변경된 설정이 적용됩니다.</p>
            </div>

            <div className="mb-4">
              <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                + 추가하기
              </button>
            </div>

            {/* Leave Types Table */}
            <div className="border border-gray-100 overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">휴가명</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">사용여부</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">연차에서 차감여부</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">생성여부</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">시간제 휴가 최소단위</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정 / 삭제</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { name: "연차", use: "사용", halfDay: "차감", production: "생성 필요", timeBase: "비허용", editable: true },
                      { name: "포상", use: "사용", halfDay: "차감 안함", production: "생성 필요", timeBase: "비허용", editable: true },
                      { name: "경조사", use: "사용", halfDay: "차감 안함", production: "생성 없이 사용", timeBase: "비허용", editable: true },
                      { name: "공가", use: "사용", halfDay: "차감 안함", production: "생성 없이 사용", timeBase: "1시간", editable: true },
                      { name: "출장", use: "사용", halfDay: "차감 안함", production: "생성 없이 사용", timeBase: "1시간", editable: true },
                      { name: "반차", use: "사용", halfDay: "차감", production: "생성 없이 사용", timeBase: "4시간", editable: true },
                      { name: "대휴", use: "사용", halfDay: "차감 안함", production: "생성 없이 사용", timeBase: "4시간", editable: true },
                      { name: "교육훈련", use: "사용", halfDay: "차감 안함", production: "생성 없이 사용", timeBase: "비허용", editable: true },
                    ].map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.name}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.halfDay}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.production}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.timeBase}</td>
                        <td className="px-3 py-2 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                              수정
                            </Button>
                            <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                              삭제
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 시간제 휴가 관련 설정 */}
            <div className="mb-6">
              <h4 className="text-xs text-gray-900 mb-3">시간제 휴가 관련 설정</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700">- 1일 최대 휴가 시간 :</span>
                  <RadioGroup defaultValue="no-limit" className="flex items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4-hours" id="time-4hours" />
                      <Label htmlFor="time-4hours" className="text-xs text-gray-700 cursor-pointer">
                        4시간
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2-hours" id="time-2hours" />
                      <Label htmlFor="time-2hours" className="text-xs text-gray-700 cursor-pointer">
                        2시간
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no-limit" id="time-no-limit" />
                      <Label htmlFor="time-no-limit" className="text-xs text-gray-700 cursor-pointer">
                        제한없음
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700">- 사용 제한 :</span>
                  <RadioGroup defaultValue="no-limit-usage" className="flex items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no-both" id="usage-no-both" />
                      <Label htmlFor="usage-no-both" className="text-xs text-gray-700 cursor-pointer">
                        출근 및 퇴근시간에 붙여서만 사용
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no-limit-usage" id="usage-no-limit" />
                      <Label htmlFor="usage-no-limit" className="text-xs text-gray-700 cursor-pointer">
                        제한없음
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              
              <div className="mt-4">
                <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                  저장
                </Button>
              </div>
            </div>

            {/* 연차촉진 관리 */}
            <div className="mb-6">
              <h4 className="text-xs text-gray-900 mb-3">연차촉진 관리</h4>
              
              <div className="space-y-2 mb-4 text-black">
                <p className="text-xs text-black">근로기준법에 따라 연차를 촉진하고 관리하는 기능입니다.</p>
                <p className="text-xs text-black">연차 전년 강제이 연차 사용 자유를 확진하여 사용하지 않은 미 사용을 발송하고, 미경을 수리한 사용자는 사경자유호 기업촉 수 있습니다.</p>
              </div>

              <div className="flex items-center gap-3">
                <RadioGroup defaultValue="not-use" className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="use" id="promotion-mgmt-use" />
                    <Label htmlFor="promotion-mgmt-use" className="text-xs text-gray-700 cursor-pointer">
                      사용
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="not-use" id="promotion-mgmt-not-use" />
                    <Label htmlFor="promotion-mgmt-not-use" className="text-xs text-gray-700 cursor-pointer">
                      사용 안 함
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* 연차촉진 알림 설정 */}
            <div className="mb-6">
              <h4 className="text-xs text-gray-900 mb-3">연차촉진 알림 설정</h4>
              <div className="space-y-2 mb-4 text-black">
                <p className="text-xs text-black">연차촉진기간이 도래하면 설정한 일정에 따라 관리자에게 오피스 알림을 발송합니다.</p>
                <p className="text-xs text-black">사용계획 작성 알림은 촉진메일을 수취 후 사용계획 기안을 하지 않은 경우에 한 해 아래에 설정한 일정에 따라 알림을 발송합니다.</p>
                <p className="text-xs text-black">연차촉진 알림의 경우 휴가생성정책이 [회계일 기준]으로 설정 경우에 한하여 제공되며, 월차촉진 알림은 [회계일 기준, 입사일 기준] 모두 제공됩니다.</p>
              </div>

              <div className="space-y-3">
                <h5 className="text-xs text-gray-900 mb-2">연차촉진 알림</h5>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 1차 촉진 알림: 연차소멸 6개월 전 :</span>
                  <Select defaultValue="3-month">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3-month">3월 전</SelectItem>
                      <SelectItem value="6-month">6월 전</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 2차 촉진 알림: 연차소멸 2개월 전 :</span>
                  <Select defaultValue="3-month">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-month">1월 전</SelectItem>
                      <SelectItem value="2-month">2월 전</SelectItem>
                      <SelectItem value="3-month">3월 전</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 사용계획 작성 알림: 촉진메일 발송일 후 :</span>
                  <Select defaultValue="7-days">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7-days">7일 후</SelectItem>
                      <SelectItem value="14-days">14일 후</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* 월차촉진 알림 */}
            <div className="mb-6">
              <h5 className="text-xs text-gray-900 mb-3">월차촉진 알림</h5>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 1차 촉진 알림: 월차소멸 3개월 전 :</span>
                  <Select defaultValue="3-month">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3-month">3월 전</SelectItem>
                      <SelectItem value="6-month">6월 전</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 2차 촉진 알림: 월차소멸 1개월 전 :</span>
                  <Select defaultValue="3-month">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-month">1월 전</SelectItem>
                      <SelectItem value="2-month">2월 전</SelectItem>
                      <SelectItem value="3-month">3월 전</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-48">- 사용계획 작성 알림: 촉진메일 발송일 후 :</span>
                  <Select defaultValue="7-days">
                    <SelectTrigger className="h-8 w-32 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7-days">7일 후</SelectItem>
                      <SelectItem value="14-days">14일 후</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "schedule" && (
        <div className="max-w-6xl">
          {/* Attendance Check Method Settings */}
          <div>
            <h3 className="text-sm text-gray-900 mb-4">출퇴근 체크 방법 설정</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">메신저, 웹, 근태앱, 연동기기 설정 중 출근체크와 퇴근체크 수단을 각각 다르게 설정할 수 있습니다. 출퇴근 체크 이외의 근무체크(근무상태관리에서 설정)는 출근 체크 이후에 모든 체크 수단에서 체크할 수 있습니다.</p>
              <p className="text-xs">- 메신저/웹 체크 시 IP제한 여부 : 메신저 또는 웹 체크 시 IP제한으로 설정한 IP주소에서만 근무체크 가능하도록 설정합니다. IP주소는 [근무 장소]에서 등록할 수 있습니다.</p>
              <p className="text-xs">- 메신저 자동출퇴근 체크 사용 여부 : 메신저 자동출퇴근 체크 사용을 선택하면, 메신저 로그인/로그아웃 시 자동으로 출근/퇴근 체크됩니다.</p>
              <p className="text-xs">* 사용할 PC메신저 또는 근태앱에서 근태체크할 계정을 1회 설정해야 합니다. 설정한 디바이스별 근태계정은 변경할 수 있으며, 변경된 다음 날부터 실제 근태체크에 적용됩니다.</p>
            </div>

            {/* 출근 체크를 수단 */}
            <div className="mb-4">
              <div className="flex items-start gap-3">
                <span className="text-xs text-gray-700 whitespace-nowrap">- 출근 체크용 수단 :</span>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkin-messenger" defaultChecked />
                    <Label htmlFor="checkin-messenger" className="text-xs text-gray-700 cursor-pointer">
                      메신저
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkin-web" defaultChecked />
                    <Label htmlFor="checkin-web" className="text-xs text-gray-700 cursor-pointer">
                      웹
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkin-gps" defaultChecked />
                    <Label htmlFor="checkin-gps" className="text-xs text-gray-700 cursor-pointer">
                      GPS(근태앱)
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            {/* 퇴근 체크를 수단 */}
            <div className="mb-4">
              <div className="flex items-start gap-3">
                <span className="text-xs text-gray-700 whitespace-nowrap">- 퇴근 체크용 수단 :</span>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkout-messenger" defaultChecked />
                    <Label htmlFor="checkout-messenger" className="text-xs text-gray-700 cursor-pointer">
                      메신저
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkout-web" defaultChecked />
                    <Label htmlFor="checkout-web" className="text-xs text-gray-700 cursor-pointer">
                      웹
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="checkout-gps" defaultChecked />
                    <Label htmlFor="checkout-gps" className="text-xs text-gray-700 cursor-pointer">
                      GPS(근태앱)
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            {/* 메신저/웹 체크 시 IP제한 여부 */}
            <div className="mb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-700">- 메신저/웹 체크 시 IP제한 여부 :</span>
                <RadioGroup defaultValue="no-restriction" className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ip-restricted" id="ip-restricted" />
                    <Label htmlFor="ip-restricted" className="text-xs text-gray-700 cursor-pointer">
                      IP제한
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no-restriction" id="no-restriction" />
                    <Label htmlFor="no-restriction" className="text-xs text-gray-700 cursor-pointer">
                      제한없이 체크
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>

          {/* Work Location Settings */}
          <div className="mt-8">
            <h3 className="text-sm text-gray-900 mb-3">근무 장소</h3>
            <p className="text-xs text-gray-700 mb-3">근무장소별 IP대역, GPS범위, 외부연동기기 연동여부를 설정할 수 있습니다.</p>
            
            <Button className="h-8 px-4 text-xs mb-4" style={{ backgroundColor: "#2A4B9B" }}>
              + 장소 등록
            </Button>

            {/* Work Location Table */}
            <div className="border border-gray-100 overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무 장소</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">IP주소</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">GPS좌표</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정/삭제</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">본사</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">192.168.0.*</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">-</td>
                      <td className="px-3 py-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                            수정
                          </Button>
                          <Button className="h-6 px-2 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                            삭제
                          </Button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {activeSettingsTab === "holiday" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-3">일일근무규칙</h3>
            
            <div className="mb-4 text-black space-y-2">
              <p className="text-xs">출근에서 퇴근까지 하루 단위의 근무규칙을 설정합니다. 여기서 설정한 근무규칙 코드를 가지고 근무형태 또는 근무계획을 설정할 수 있습니다.</p>
              <p className="text-xs">1개의 기본규칙은 삭제할 수 없으며, 적용해야할 근무규칙이 삭제되었을때 기본규칙으로 변경되어 적용됩니다.</p>
            </div>

            <Button className="h-8 px-4 text-xs mb-4" style={{ backgroundColor: "#2A4B9B" }}>
              + 근무규칙 추가
            </Button>

            {/* Daily Work Rules Table */}
            <div className="border border-gray-100 overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">코드</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">이름</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">출근</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">퇴근</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">사용 여부</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { code: "상근제", name: "8시출근", start: "08:00", end: "17:00", use: "사용", isDefault: true },
                      { code: "야간", name: "교대.야간", start: "19:00", end: "07:00(+1)", use: "사용", isDefault: false },
                      { code: "주간", name: "교대.주간", start: "07:00", end: "19:00", use: "사용", isDefault: false },
                      { code: "자율", name: "자율출퇴근", start: "설정 안 함", end: "설정 안 함", use: "사용", isDefault: false },
                    ].map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">
                          <div className="flex items-center justify-center gap-1">
                            {row.isDefault && <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />}
                            <span>{row.code}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.name}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.start}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.end}</td>
                        <td className="px-3 py-2 text-gray-900 text-center">{row.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "settings" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-4">재택 출퇴근 허용</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">재택근무 허용으로 설정하는 경우, 허용된 사용자가 근태앱에서 설정한 재택 근무지에서 출퇴근 체크를 할 수 있습니다.</p>
              <p className="text-xs">등록한 근무지는 사용자 임의로 수정, 삭제할 수 없으며, 변경이 필요한 경우 관리자가 초기화 후 재등록하여 사용합니다.</p>
              <p className="text-xs">허용 대상자 설정을 변경할 경우 등록된 이전 근무지는 초기화되고 최초 1회 재등록 후 사용 가능합니다.</p>
            </div>

            <div className="mb-6">
              <RadioGroup defaultValue="not-allow" className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-allow" id="remote-not-allow" />
                  <Label htmlFor="remote-not-allow" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="allow-all" id="remote-allow-all" />
                  <Label htmlFor="remote-allow-all" className="text-xs text-gray-700 cursor-pointer">
                    모두 허용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="individual" id="remote-individual" />
                  <Label htmlFor="remote-individual" className="text-xs text-gray-700 cursor-pointer">
                    개별 허용
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "notification" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-4">급여관리 사용 여부</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">임직원의 급여 내역을 관리하고 사용자에게 급여명세서를 교부할 수 있습니다.</p>
              <p className="text-xs">관리자는 급여대장을 작성하고 전자결재를 통해 급여지급 품의를 기안 할 수 있습니다.</p>
            </div>

            <div className="mb-6">
              <RadioGroup defaultValue="not-use" className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="use" id="salary-use" />
                  <Label htmlFor="salary-use" className="text-xs text-gray-700 cursor-pointer">
                    사용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-use" id="salary-not-use" />
                  <Label htmlFor="salary-not-use" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "external-work" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-4">전자계약 사용 여부</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">임직원 대상 전자계약을 생성하고 요청할 수 있습니다.</p>
            </div>

            <div className="mb-6">
              <RadioGroup defaultValue="not-use" className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="use" id="contract-use" />
                  <Label htmlFor="contract-use" className="text-xs text-gray-700 cursor-pointer">
                    사용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-use" id="contract-not-use" />
                  <Label htmlFor="contract-not-use" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "certificate" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-4">증명서 발급 사용 여부</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">인사 관련 증명서를 신청하고 발급할 수 있습니다.</p>
            </div>

            <div className="mb-6">
              <RadioGroup defaultValue="not-use" className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="use" id="certificate-use" />
                  <Label htmlFor="certificate-use" className="text-xs text-gray-700 cursor-pointer">
                    사용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-use" id="certificate-not-use" />
                  <Label htmlFor="certificate-not-use" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeSettingsTab === "away-management" && (
        <div className="max-w-6xl">
          <div>
            <h3 className="text-sm text-gray-900 mb-4">이석관리 사용 여부</h3>
            
            <div className="mb-6 text-black space-y-2">
              <p className="text-xs">일정 시간동안 PC 움직임이 없을 경우 이석으로 간주하여, 이석 시간에 대한 사유를 소명하고, 소명 내용에 따라 근무시간 또는 휴게시간으로 처리되도록 할 수 있습니다. 근무시간 또는 휴게시간으로 처리되도록 할 수 있습니다.</p>
            </div>

            <div className="mb-6">
              <RadioGroup defaultValue="not-use" className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="use" id="away-use" />
                  <Label htmlFor="away-use" className="text-xs text-gray-700 cursor-pointer">
                    사용
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="not-use" id="away-not-use" />
                  <Label htmlFor="away-not-use" className="text-xs text-gray-700 cursor-pointer">
                    사용 안 함
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="mt-4">
              <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                저장
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
