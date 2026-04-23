import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, FileText, CalendarIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Checkbox } from "../../components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Calendar } from "../../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";

export function WorkManagementPage() {
  const [activeWorkTab, setActiveWorkTab] = useState("basic-hours");
  const [selectedYear, setSelectedYear] = useState(2025);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-6">전사근무관리</h1>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-100">
          <button
            onClick={() => setActiveWorkTab("basic-hours")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "basic-hours"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            기준 근무시간
          </button>
          <button
            onClick={() => setActiveWorkTab("vacation")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "vacation"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            휴가현황
          </button>
          <button
            onClick={() => setActiveWorkTab("probation")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "probation"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            수동휴가생성
          </button>
          <button
            onClick={() => setActiveWorkTab("annual-leave")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "annual-leave"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            연차촉진관리
          </button>
          <button
            onClick={() => setActiveWorkTab("leave")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "leave"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            휴직자설정
          </button>
          <button
            onClick={() => setActiveWorkTab("attendance")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "attendance"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            근태현황
          </button>
          <button
            onClick={() => setActiveWorkTab("work-type")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "work-type"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            근무체크확인
          </button>
          <button
            onClick={() => setActiveWorkTab("monthly-work")}
            className={`px-4 py-2 text-sm ${
              activeWorkTab === "monthly-work"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            일근무기준관리
          </button>
        </div>
      </div>

      {activeWorkTab === "basic-hours" && (
        <div className="max-w-6xl">
          {/* Instructions */}
          <div className="mb-6 text-black space-y-2">
            <p className="text-xs">회사에서 공통적으로 사용하는 월 근무시간 기준을 설정할 수 있습니다.</p>
            <p className="text-xs">이는 연장근무신청/근무계획수정/휴(무)일근무신청 등에서 월 기준 소정/연장 근무시간으로 표시되며, 계획한 시간과 비교할 수 있는 기준으로 사용됩니다.</p>
            <p className="text-xs">월별 소정/연장근무시간 기준을 직접 입력하여 설정하세요.</p>
          </div>

          {/* Year Selector */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setSelectedYear(selectedYear - 1)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <span className="text-gray-900">{selectedYear}년</span>
            <button
              onClick={() => setSelectedYear(selectedYear + 1)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Work Hours Table */}
          <div className="border border-gray-100 overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">월</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">근무일수</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">8시간/일</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">소정</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">연장</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">총 근무시간</th>
                    <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">비고</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { month: "1월", workDays: "23일", hours: "184시간", scheduled: "184", overtime: "0", total: "184" },
                    { month: "2월", workDays: "20일", hours: "160시간", scheduled: "160", overtime: "0", total: "160" },
                    { month: "3월", workDays: "21일", hours: "168시간", scheduled: "168", overtime: "0", total: "168" },
                    { month: "4월", workDays: "22일", hours: "176시간", scheduled: "176", overtime: "0", total: "176" },
                    { month: "5월", workDays: "22일", hours: "176시간", scheduled: "176", overtime: "0", total: "176" },
                    { month: "6월", workDays: "21일", hours: "168시간", scheduled: "168", overtime: "0", total: "168" },
                    { month: "7월", workDays: "23일", hours: "184시간", scheduled: "184", overtime: "0", total: "184" },
                    { month: "8월", workDays: "21일", hours: "168시간", scheduled: "168", overtime: "0", total: "168" },
                    { month: "9월", workDays: "22일", hours: "176시간", scheduled: "176", overtime: "0", total: "176" },
                    { month: "10월", workDays: "23일", hours: "184시간", scheduled: "184", overtime: "0", total: "184" },
                    { month: "11월", workDays: "20일", hours: "160시간", scheduled: "160", overtime: "0", total: "160" },
                    { month: "12월", workDays: "23일", hours: "184시간", scheduled: "184", overtime: "0", total: "184" },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-200 last:border-b-0">
                      <td className="px-4 py-2 text-sm text-gray-900">{row.month}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{row.workDays}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{row.hours}</td>
                      <td className="px-4 py-2">
                        <Input
                          type="text"
                          defaultValue={row.scheduled}
                          className="h-7 text-xs w-20"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <Input
                          type="text"
                          defaultValue={row.overtime}
                          className="h-7 text-xs w-20"
                        />
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-900">{row.total}</td>
                      <td className="px-4 py-2">
                        <Input
                          type="text"
                          placeholder="비고"
                          className="h-7 text-xs"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
            저장
          </Button>
        </div>
      )}

      {activeWorkTab === "vacation" && (
        <div>
          {/* Date Range and Filters */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {/* Date Range Selector */}
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronLeft className="h-4 w-4 text-gray-600" />
                </button>
                <span className="text-sm text-gray-900">2025-03-01 ~ 2026-02-28</span>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                </button>
              </div>

              {/* Date Filter */}
              <div className="flex items-center gap-2">
                <Select>
                  <SelectTrigger className="h-7 w-32 text-xs rounded-none">
                    <SelectValue placeholder="부서" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체부서</SelectItem>
                    <SelectItem value="full-time">한샘SDI운영본부</SelectItem>
                    <SelectItem value="contract">삼성SDI운영본부</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Search and Excel */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="사원, 팀, 검색"
                  className="h-7 pl-8 pr-3 text-xs border border-gray-200 focus:outline-none focus:border-gray-300"
                />
              </div>
              <button className="h-7 w-7 flex items-center justify-center border border-gray-200 hover:bg-gray-50">
                <FileText className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Vacation Table */}
          <div className="border border-gray-100 overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-gray-50">
                  <tr>
                    {/* Fixed Columns */}
                    <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">
                      이름
                    </th>
                    <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">
                      입사일
                    </th>
                    <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">
                      올해 생성
                    </th>
                    
                    {/* 생성내역 Section */}
                    <th colSpan={3} className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">
                      생성내역
                    </th>
                    
                    {/* 사용현황 Section */}
                    <th colSpan={9} className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">
                      사용현황
                    </th>
                    
                    <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">
                      잔여
                    </th>
                  </tr>
                  <tr>
                    {/* 생성내역 columns */}
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">정기</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">포상</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">기타</th>
                                              
                    {/* 사용현황 columns */}
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">연차</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">포상</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">월차</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">경조사</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">공가</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">출장</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">반차</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">대휴</th>
                    <th className="px-3 py-1.5 text-center text-gray-700 border-b border-r border-gray-200">교육훈련</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { name: "김수현\n(rlatkdgus)", date: "2023-07-01", status: "20일", gen1: "16일", gen2: "4일", gen3: "0일", use1: "0일", use2: "0일", use3: "10일", use4: "0일", use5: "0일", use6: "0일", use7: "4시간", use8: "0일", use9: "5일", remain: "4일 4시간" },
                    { name: "김정연\n(balancing)", date: "2023-07-01", status: "16일", gen1: "16일", gen2: "0일", gen3: "0일", use1: "0일", use2: "0일", use3: "4일", use4: "0일", use5: "0일", use6: "0일", use7: "4시간", use8: "0일", use9: "0일", remain: "11일 4시간" },
                    { name: "오정민\n(jwori)", date: "2023-07-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "1일", use4: "3일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "0일", remain: "15일" },
                    { name: "신현진\n(shjin04)", date: "2023-07-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "4일", use4: "0일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "5일", remain: "10일" },
                    { name: "박지영\n(flyingtk)", date: "2023-10-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "5일", use4: "0일", use5: "0일", use6: "0일", use7: "4시간", use8: "0일", use9: "0일", remain: "13일 4시간" },
                    { name: "이다혜\n(daHye123)", date: "2023-12-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "7일", use4: "0일", use5: "0일", use6: "0일", use7: "4시간", use8: "0일", use9: "0일", remain: "11일 4시간" },
                    { name: "김유나\n(yyyuna2005)", date: "2022-07-03", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "12일", use4: "4시간", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "2일", remain: "4일 4시간" },
                    { name: "유은모\n(shimin9915)", date: "2022-07-03", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "4시간", use3: "4일", use4: "0일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "0일", remain: "14일 4시간" },
                    { name: "홍동욱\n(hwarang20)", date: "2022-04-11", status: "19일", gen1: "16일", gen2: "0일", gen3: "0일", use1: "0일", use2: "0일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "10일", remain: "6일" },
                    { name: "이상민\n(ialla1994mr)", date: "2022-08-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "0일", use3: "9일", use4: "0일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "0일", remain: "10일" },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-900 border-r border-gray-200 whitespace-pre-line">{row.name}</td>
                      <td className="px-3 py-2 text-gray-900 border-r border-gray-200">{row.date}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.status}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.gen1}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.gen2}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.gen3}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use1}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use2}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use3}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use4}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use5}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use6}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use7}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use8}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.use9}</td>
                      <td className="px-3 py-2 text-gray-900 text-center">{row.remain}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-700">
              총 인원: 28
            </div>
            <Button 
              className="h-7 px-4 text-xs"
              style={{ backgroundColor: "#2A4B9B" }}
            >
              엑셀 다운로드
            </Button>
          </div>
        </div>
      )}

      {activeWorkTab === "probation" && (
        <div className="max-w-6xl">
          {/* Instructions */}
          <div className="mb-6 text-black space-y-2">
            <p className="text-xs">입사시 '근로조건통지서'를 작성하면 근속년수에 따른 연차는 '연차발생관리' 화면에서 자동으로 생성되며,</p>
            <p className="text-xs">해당 화면에서 제공되는 '연차발생관리' 화면의 프리셋 외 추가로 생성해야할 수 있는 휴가(포상 휴가등)를 관리합니다.</p>
            <p className="text-xs">*수습부터 입력 시점까지 입사자 외엔 직접 생성이 필요하니 주의해 주세요.</p>
          </div>

          {/* Add Button */}
          <div className="mb-6">
            <Button className="h-8 px-4 text-xs" style={{ backgroundColor: "#1FC5A8", color: "white" }}>
              + 수동휴가 추가
            </Button>
          </div>

          {/* Section 1: Target Selection */}
          <div className="mb-8">
            <div className="mb-4">
              <h3 className="text-sm text-gray-900 mb-2">대상자 선택</h3>
            </div>

            <RadioGroup defaultValue="org">
              <div className="flex items-center gap-6 mb-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="org" id="target-org" />
                  <Label htmlFor="target-org" className="text-xs text-gray-700 cursor-pointer">
                    조직별
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="search" id="target-search" />
                  <Label htmlFor="target-search" className="text-xs text-gray-700 cursor-pointer">
                    개인별 검색
                  </Label>
                </div>
              </div>
            </RadioGroup>

            <div className="flex gap-2">
              <Select>
                <SelectTrigger className="h-8 w-48 text-xs">
                  <SelectValue placeholder="조직" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체조직</SelectItem>
                  <SelectItem value="dev">개발팀</SelectItem>
                  <SelectItem value="sales">영업팀</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Section 2: Target Name Selection */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gray-900">대상 명의 선택</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-blue-600">1 명</span>
                <button className="text-xs text-blue-600 hover:underline">전체 초기 설정</button>
              </div>
            </div>

            <div className="border border-gray-100 overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-gray-700 border-b border-r border-gray-200">
                        <Checkbox />
                      </th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">이름</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">소속 정보</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">입사일</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">소속 기준</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">민간</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">접각</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">중복구분</th>
                      <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">비고</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[
                      { name: "김수현", dept: "개발팀", joinDate: "2021-10-01", basis: "5년차", min: "16일", jae: "0일", duplicate: "0일", note: "0일" },
                      { name: "홍민기", dept: "운영팀", joinDate: "2022-07-03", basis: "5년차", min: "14일", jae: "0일", duplicate: "0일", note: "0일" },
                      { name: "류지수", dept: "운영팀", joinDate: "2022-07-03", basis: "5년차", min: "14일", jae: "3일", duplicate: "3일", note: "0일" },
                      { name: "김영준", dept: "운영팀", joinDate: "2022-04-10", basis: "5년차", min: "16일", jae: "0일", duplicate: "1일", note: "0일" },
                      { name: "백승환", dept: "운영팀", joinDate: "2022-09-01", basis: "5년차", min: "14일", jae: "3일", duplicate: "3일", note: "0일" },
                      { name: "김도현", dept: "운영팀", joinDate: "2023-04-17", basis: "5년차", min: "15일", jae: "0일", duplicate: "0일", note: "0일" },
                      { name: "신동욱", dept: "운영팀", joinDate: "2024-11-01", basis: "5년차", min: "1일", jae: "0일", duplicate: "0일", note: "0일" },
                      { name: "신동욱", dept: "운영팀", joinDate: "2024-11-04", basis: "5년차", min: "5일", jae: "0일", duplicate: "0일", note: "9일" },
                    ].map((row, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                        <td className="px-3 py-2 border-r border-gray-200">
                          <Checkbox />
                        </td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.name}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.dept}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.joinDate}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.basis}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.min}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.jae}</td>
                        <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.duplicate}</td>
                        <td className="px-3 py-2 text-gray-900 text-center">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Section 3: Vacation Type Selection */}
          <div className="mb-8">
            <div className="mb-4">
              <h3 className="text-sm text-gray-900 mb-2">생성할 휴가 종류 선택</h3>
              <p className="text-xs text-gray-600">선택한 휴가를 변경하면 휴가량 등의 입력된 내용이 초기화될 수 있습니다. 내용 초기화를 반영한 상태에서 변경된 휴가 종류 입력 시 자동 완성됩니다.</p>
            </div>

            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-32">접각 휴가(연)</Label>
                <div className="flex-1 flex items-center gap-2">
                  <Input type="text" defaultValue="회사 휴가(연)" className="h-8 text-xs" />
                  <span className="text-xs">/ 연도</span>
                  <Button variant="outline" className="h-8 px-3 text-xs">
                    찾아봄 설정
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-32">휴가</Label>
                <Select>
                  <SelectTrigger className="h-8 flex-1 text-xs">
                    <SelectValue placeholder="선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="annual">연차</SelectItem>
                    <SelectItem value="reward">포상</SelectItem>
                    <SelectItem value="other">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-32">생성 일자(연)</Label>
                <Input type="text" placeholder="연도 입력" className="h-8 flex-1 text-xs" />
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-32">일수</Label>
                <Input type="text" placeholder="일수 입력" className="h-8 flex-1 text-xs" />
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-32">추가 설명</Label>
                <Textarea placeholder="추가 설명 입력" className="flex-1 text-xs min-h-20" />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-start">
            <Button className="h-9 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
              생성하기
            </Button>
          </div>
        </div>
      )}

      {activeWorkTab === "annual-leave" && (
        <div className="max-w-6xl">
          {/* Instructions */}
          <div className="mb-6 text-black space-y-2">
            <p className="text-xs">사용자별 현재 잔여 연차와 사용기한을 확인하여 연차사용 촉구 메일을 발송하세요.</p>
            <p className="text-xs">최대 2회 발송 가능하며, 사용 촉구 매일을 수취한 사용자가 연차사용계획을 발송(기안)한 경우, 완료 처리됩니다.</p>
          </div>

          {/* Search Section */}
          <div className="mb-6 space-y-4">
            <h3 className="text-sm text-gray-900">검색</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-20">사용 기한</Label>
                <div className="flex items-center gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="h-8 w-36 text-xs justify-start">
                        <CalendarIcon className="mr-2 h-3 w-3" />
                        날짜 선택
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" />
                    </PopoverContent>
                  </Popover>
                  <span className="text-xs text-gray-500">~</span>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="h-8 w-36 text-xs justify-start">
                        <CalendarIcon className="mr-2 h-3 w-3" />
                        날짜 선택
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="all-employees" />
                  <Label htmlFor="all-employees" className="text-xs text-gray-700 cursor-pointer">
                    잔여 연차가 있는 경우만 표시
                  </Label>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-20">조직</Label>
                <Select>
                  <SelectTrigger className="h-8 w-48 text-xs">
                    <SelectValue placeholder="전체" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="dev">개발팀</SelectItem>
                    <SelectItem value="sales">영업팀</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-4">
                <Label className="text-xs text-gray-700 w-20">상태</Label>
                <Select>
                  <SelectTrigger className="h-8 w-48 text-xs">
                    <SelectValue placeholder="전체" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="sendB">발송전</SelectItem>
                    <SelectItem value="1sent">1차 완료</SelectItem>
                    <SelectItem value="2sent">2차 완료</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Button className="h-8 px-6 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                  확인
                </Button>
                <Button variant="outline" className="h-8 px-6 text-xs">
                  초기화
                </Button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-blue-600">총 결과 목록</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs text-blue-600 hover:underline">확인 상태 </button>
                <span className="text-xs text-gray-500">페이지</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-100 overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-gray-700 border-b border-r border-gray-200">
                      <Checkbox />
                    </th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">이름(아이디)</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">입사일</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">구분</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">사용 기한</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">잔여</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">발송시간</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">수신확인</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">상태</th>
                    <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">처리</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {[
                    { name: "김수현(hrms)", joinDate: "2021-07-01", vacGb: "연차", basis: "2024-03-28", days: "5일", time: "-", notice: "-", status: "미발송" },
                    { name: "황건만(hwangse)", joinDate: "2021-07-01", vacGb: "연차", basis: "2024-03-28", days: "4일", time: "-", notice: "-", status: "미발송" },
                    { name: "홍성수(seoul)", joinDate: "2021-07-01", vacGb: "연차", basis: "2024-03-28", days: "4.5일", time: "-", notice: "-", status: "미발송" },
                    { name: "신준호(readya)", joinDate: "2021-07-01", vacGb: "연차", basis: "2024-03-28", days: "5일", time: "-", notice: "-", status: "미발송" },
                    { name: "홍기영(hwanga)", joinDate: "2021-10-01", vacGb: "연차", basis: "2024-03-28", days: "5.5일", time: "-", notice: "-", status: "미발송" },
                    { name: "류수빈(ohlia72ha)", joinDate: "2021-12-01", vacGb: "연차", basis: "2024-03-28", days: "4.5일", time: "-", notice: "-", status: "미발송" },
                    { name: "류기수(aryss2005)", joinDate: "2022-07-03", vacGb: "연차", basis: "2024-03-28", days: "1.5일", time: "-", notice: "-", status: "미발송" },
                    { name: "홍정민(shimins815)", joinDate: "2022-07-03", vacGb: "연차", basis: "2024-03-28", days: "4일", time: "-", notice: "-", status: "미발송" },
                    { name: "황선정(hwangg626)", joinDate: "2022-04-10", vacGb: "연차", basis: "2024-03-28", days: "18일", time: "-", notice: "-", status: "미발송" },
                    { name: "유실무(ualasl94mr)", joinDate: "2022-09-01", vacGb: "연차", basis: "2024-03-28", days: "0일", time: "-", notice: "-", status: "미발송" },
                    { name: "신철수(Eusrsl95um)", joinDate: "2022-04-17", vacGb: "연차", basis: "2024-03-28", days: "-", time: "-", notice: "-", status: "미발송" },
                    { name: "김도준(rrpe14897)", joinDate: "2022-04-17", vacGb: "연차", basis: "2024-03-28", days: "3일", time: "-", notice: "-", status: "미발송" },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                      <td className="px-3 py-2 border-r border-gray-200">
                        <Checkbox />
                      </td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.name}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.joinDate}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.vacGb}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.basis}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.days}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.time}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.notice}</td>
                      <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{row.status}</td>
                      <td className="px-3 py-2 text-center">
                        <Button className="h-6 px-3 text-xs" style={{ backgroundColor: "#2A4B9B" }}>
                          발송
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeWorkTab !== "basic-hours" && activeWorkTab !== "vacation" && activeWorkTab !== "probation" && activeWorkTab !== "annual-leave" && (
        <div className="text-center py-12 text-gray-500">
          {activeWorkTab === "leave" && "휴직지관정 페이지 준비 중입니다."}
          {activeWorkTab === "attendance" && "근태설정 페이지 준비 중입니다."}
          {activeWorkTab === "work-type" && "근로형태관정 페이지 준비 중입니다."}
          {activeWorkTab === "monthly-work" && "월근무가능관정 페이지 준비 중입니다."}
        </div>
      )}
    </div>
  );
}
