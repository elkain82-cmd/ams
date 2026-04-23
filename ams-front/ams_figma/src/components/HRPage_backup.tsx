import { useState } from "react";
import { Search, ChevronDown, Plus, UserCircle, Camera, X, CalendarIcon, ChevronLeft, ChevronRight, FileText, Star, Minus } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";

export function HRPage() {
  const [activeSubMenu, setActiveSubMenu] = useState("employees");
  const [activeTab, setActiveTab] = useState("list");
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [accountStatus, setAccountStatus] = useState("active");
  const [joinDate, setJoinDate] = useState<Date>();
  const [resignDate, setResignDate] = useState<Date>();
  const [showProfileUploadDialog, setShowProfileUploadDialog] = useState(false);
  const [uploadCriteria, setUploadCriteria] = useState("id");
  const [activeWorkTab, setActiveWorkTab] = useState("basic-hours");
  const [selectedYear, setSelectedYear] = useState(2025);
  const [activeSettingsTab, setActiveSettingsTab] = useState("work-code");
  const [notificationManager, setNotificationManager] = useState("department");
  const [timeDisplayUnit, setTimeDisplayUnit] = useState("minute");
  const [pcAutoAttendance, setPcAutoAttendance] = useState("not-use");
  const [workCodeType, setWorkCodeType] = useState("model");
  const [leaveAccrualType, setLeaveAccrualType] = useState("annual");
  const [leaveExtraYear, setLeaveExtraYear] = useState("not-use");
  const [timeBasedLeave, setTimeBasedLeave] = useState("not-use");
  const [leaveTransfer, setLeaveTransfer] = useState("not-use");
  const [positions, setPositions] = useState([
    { grade: 1, titles: ["대표이사"] },
    { grade: 2, titles: ["표시장"] },
    { grade: 3, titles: ["전무", "상무", "이사"] },
    { grade: 4, titles: ["팀장", "부장", "차장", "과장"] },
    { grade: 5, titles: ["프로", "대리"] },
  ]);
  const [duties, setDuties] = useState(["기획", "관리", "영업", "생산", "기능", "시스템 응용"]);
  const [newPositionInputs, setNewPositionInputs] = useState<{[key: number]: boolean}>({});
  const [showDutyInput, setShowDutyInput] = useState(false);
  const [workTypes, setWorkTypes] = useState([
    { name: "정규직", category: "주간/반복형", code: "G", active: true },
    { name: "연구직", category: "선택근무제시간", code: "N", active: true },
    { name: "임원·고문", category: "근무시간의 대상 제외", code: "C", active: true },
    { name: "교대근무", category: "근무시간의 대상 제외", code: "P", active: true },
  ]);
  const [workTypeCategory, setWorkTypeCategory] = useState("weekly");
  const [overtimeType, setOvertimeType] = useState("no-approval");
  const [personalPlanRequired, setPersonalPlanRequired] = useState("not-required");

  const subMenus = [
    { id: "employees", label: "임직원관리" },
    { id: "organization", label: "조직관리" },
    { id: "work-management", label: "전사근무관리" },
    { id: "hr-settings", label: "인사설정관리" },
    { id: "positions", label: "직위/직무설정" },
    { id: "work-types", label: "근로형태" },
  ];

  const employees = [
    {
      id: "1",
      name: "류성수",
      userId: "dain21c",
      password: "********",
      department: "일반직",
      position: "팀장",
      phone: "",
      hp: "010-9001-7969",
      organization: "한샘ITO운영본부",
      employeeNumber: "2021A018",
      joinDate: "2021-12-01",
      createdDate: "1977-10-20",
      status: "정상",
    },
    {
      id: "2",
      name: "홍민기",
      userId: "hmgcjn",
      password: "********",
      department: "일반직",
      position: "프로",
      phone: "",
      hp: "010-9963-7484",
      organization: "운영팀",
      employeeNumber: "2021A016",
      joinDate: "2021-10-01",
      createdDate: "1990-06-12",
      status: "정상",
    },
    
  ];

  const toggleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(employees.map((e) => e.id));
    }
  };

  const toggleSelectEmployee = (id: string) => {
    if (selectedEmployees.includes(id)) {
      setSelectedEmployees(selectedEmployees.filter((eid) => eid !== id));
    } else {
      setSelectedEmployees([...selectedEmployees, id]);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Sidebar - Sub Menu */}
      <div className="w-56 border-r border-gray-100 bg-white">
        {/* Title with Icon */}
        <div className="flex items-center gap-2 py-4 px-6">
          <UserCircle className="h-4 w-4" style={{ color: "#2A4B9B" }} />
          <h2 className="text-sm" style={{ color: "#2A4B9B" }}>
            인사관리
          </h2>
        </div>

        {/* Separator */}
        <div className="px-4 mb-2">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Sub Menu */}
        <nav className="px-4 space-y-1">
          {subMenus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setActiveSubMenu(menu.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeSubMenu === menu.id
                  ? ""
                  : "hover:bg-gray-50"
              }`}
              style={
                activeSubMenu === menu.id
                  ? { backgroundColor: "#F0F4FB", color: "#2A4B9B" }
                  : { color: "#374151" }
              }
            >
              {menu.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 bg-white overflow-auto">
        {activeSubMenu === "employees" && (
          <div className="p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-gray-900 mb-6">임직원 관리</h1>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 border-b border-gray-100">
                <button
                  onClick={() => setActiveTab("list")}
                  className={`px-4 py-2 text-sm ${
                    activeTab === "list"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  기본설정
                </button>
                <button
                  onClick={() => setActiveTab("add")}
                  className={`px-4 py-2 text-sm ${
                    activeTab === "add"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  사용자 추가
                </button>
                <button
                  onClick={() => setActiveTab("bulk-add")}
                  className={`px-4 py-2 text-sm ${
                    activeTab === "bulk-add"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  사용자 일괄 등록
                </button>
                <button
                  onClick={() => setActiveTab("bulk-edit")}
                  className={`px-4 py-2 text-sm ${
                    activeTab === "bulk-edit"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  사용자 일괄 수정
                </button>
              </div>
            </div>

            {activeTab === "bulk-add" && (
              <div className="max-w-4xl">
                
                {/* Instructions */}
                <div className="mb-6 text-black space-y-2">
                  <p className="text-xs">
                    신규 등록할 사용자 정보를 엑셀파일(.xlsx)로 업로드 하면, 최대 100건까지 한번 등록할 수 있습니다.
                  </p>
                  <p className="text-xs">
                    등록 양식 샘플을 다운로드받아, 신규 구성원 정보를 등록하세요.
                  </p>
                  <p className="text-xs">
                    사용자 등록 후, 프로필 사진 일괄 등록을 클릭하여 등록된 ID 또는 사번을 기준으로 프로필 사진을 일괄 등록할 수 있습니다.{" "}
                    <a href="#" className="text-[#1FC5A8] hover:underline">
                      샘플양식 다운로드
                    </a>
                  </p>
                </div>

                {/* Profile Picture Bulk Upload Button */}
                <div className="mb-8">
                  <Button
                    onClick={() => setShowProfileUploadDialog(true)}
                    style={{ backgroundColor: "#2A4B9B" }}
                    className="text-white hover:opacity-90"
                  >
                    프로필 사진 일괄 등록
                  </Button>
                </div>

                {/* File Upload Section */}
                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-gray-900 mb-4">사용자 일괄 등록</h3>
                  
                  <div className="flex items-center gap-3">
                    <Input
                      type="text"
                      placeholder="대상파일을 선택하세요(*.xlsx)"
                      className="flex-1 h-9 text-sm"
                      readOnly
                    />
                    <button className="text-sm text-[#1FC5A8] hover:underline whitespace-nowrap">
                      불러오기
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "bulk-edit" && (
              <div className="max-w-4xl">
                
                {/* Instructions */}
                <div className="mb-6 text-black space-y-2">
                  <p className="text-xs">
                    오피스에 이미 등록된 사용자 정보를 엑셀 파일(*.csv)에서 수정하여 최대 100건까지 한꺼번에 수정할 수 있습니다.
                  </p>
                  <p className="text-xs">
                    [임직원 정보 업데이트용 파일 다운로드]에서 일괄 수정할 부서의 임직원 정보를 다운로드 받아 데이터를 편집한 후 업로드하여 일괄 수정할 수 있습니다.
                  </p>
                </div>

                {/* Update Info Download Button */}
                <div className="mb-8">
                  <Button
                    style={{ backgroundColor: "#2A4B9B" }}
                    className="text-white hover:opacity-90"
                  >
                    임직원 정보 업데이트용 파일 다운로드
                  </Button>
                </div>

                {/* File Upload Section */}
                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-gray-900 mb-4">사용자 일괄 수정</h3>
                  
                  <div className="flex items-center gap-3">
                    <Input
                      type="text"
                      placeholder="대상파일을 선택하세요(*.xlsx)"
                      className="flex-1 h-9 text-sm"
                      readOnly
                    />
                    <button className="text-sm text-[#1FC5A8] hover:underline whitespace-nowrap">
                      불러오기
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "list" && (
              <>
                {/* Search and Options Bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <span className="text-sm text-gray-600">
                      보기 옵션 사용
                    </span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Input
                        placeholder="이름, ID, 사번 검색"
                        className="h-9 pl-3 pr-10 text-sm border-gray-300 w-64"
                      />
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                </div>

                    {/* Employee Table */}
                <div className="border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            <Checkbox
                              checked={selectedEmployees.length === employees.length}
                              onCheckedChange={toggleSelectAll}
                            />
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            이름 ▼
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            ID
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            비밀번호
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            근무형태
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            사내번호
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            휴대전화
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            소속조직
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            직위
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            사번
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            입사일
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            생년월일
                          </th>
                          <th className="px-3 py-3 text-left text-sm text-gray-700 border-b border-gray-100">
                            상태
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {employees.map((employee) => (
                          <tr
                            key={employee.id}
                            className="border-b border-gray-100 hover:bg-gray-50"
                          >
                            <td className="px-3 py-2">
                              <Checkbox
                                checked={selectedEmployees.includes(employee.id)}
                                onCheckedChange={() => toggleSelectEmployee(employee.id)}
                              />
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.name}
                            </td>
                            <td className="px-3 py-2 text-sm text-blue-600">
                              {employee.userId}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.password}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.department}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.phone}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.hp}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.organization}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.position}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.employeeNumber}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.joinDate}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.createdDate}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-900">
                              {employee.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {activeTab === "add" && (
              <div className="max-w-5xl">
                                
                {/* Instructions */}
                <div className="mb-6 text-black space-y-2">
                  <p className="text-xs">- 프로필 사진 권장 최대 사이즈는 330x330px (10MB)이하입니다.</p>
                  <p className="text-xs">- 여기서 설정한 비밀번호는 임시비밀번호로 사용자가 직접 1회 비밀번호를 변경한 후 오피스 사용이 가능합니다.</p>
                </div>

                <div className="flex gap-16">
                  {/* Profile Photo Upload */}
                  <div className="flex-shrink-0">
                    <div className="relative w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                      <UserCircle className="w-16 h-16 text-gray-400" />
                      <button className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <X className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Camera className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="flex-1 space-y-3">
                    {/* Name */}
                    <div className="flex items-center gap-3">
                      <Label className="text-sm text-gray-700 w-28">이름<span className="text-red-500">*</span></Label>
                      <Input className="h-auto text-sm w-40" />
                    </div>

                    {/* ID */}
                    <div className="flex items-center gap-3">
                      <Label className="text-sm text-gray-700 w-28">ID<span className="text-red-500">*</span></Label>
                      <Input className="h-auto text-sm w-40" />
                    </div>

                    {/* Password */}
                    <div className="flex items-center gap-3">
                      <Label className="text-sm text-gray-700 w-28">비밀번호<span className="text-red-500">*</span></Label>
                      <Input type="password" className="h-auto text-sm w-40" />
                    </div>

                    {/* Password Confirm */}
                    <div className="flex items-center gap-3">
                      <Label className="text-sm text-gray-700 w-28">비밀번호 확인<span className="text-red-500">*</span></Label>
                      <Input type="password" className="h-auto text-sm w-40" />
                    </div>
                  </div>
                </div>

                {/* Additional Form Fields */}
                <div className="mt-6 space-y-4">
                  {/* Employee Number */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">사번</Label>
                    <Input className="h-auto text-sm w-40" />
                  </div>

                  {/* Work Type */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">근무형태<span className="text-red-500">*</span></Label>
                    <Select defaultValue="regular">
                      <SelectTrigger className="h-auto text-sm w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="regular">일반직</SelectItem>
                        <SelectItem value="contract">계약직</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Join Date */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">입사일</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className="h-6 w-40 justify-start text-left text-sm px-1 py-0.5 rounded-none"
                        >
                          <CalendarIcon className="mr-1 h-4 w-4 text-[#1FC5A8]" />
                          {joinDate && joinDate.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '-').replace('.', '')}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={joinDate}
                          onSelect={setJoinDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Organization */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">소속조직</Label>
                    <div className="flex items-center gap-2">
                      <Button variant="link" className="h-auto p-0 text-sm text-blue-600">
                        조직선택
                      </Button>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-400 ml-2">(클릭하면 조직 조회 창상)</span>
                    </div>
                  </div>

                  {/* Position */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">직위</Label>
                    <Select>
                      <SelectTrigger className="h-auto text-sm w-40">
                        <SelectValue placeholder="직위" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="staff">사원</SelectItem>
                        <SelectItem value="senior">대리</SelectItem>
                        <SelectItem value="manager">과장</SelectItem>
                        <SelectItem value="director">부장</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Job Role */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">직무</Label>
                    <Select>
                      <SelectTrigger className="h-auto text-sm w-40">
                        <SelectValue placeholder="직무" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dev">개발</SelectItem>
                        <SelectItem value="design">디자인</SelectItem>
                        <SelectItem value="sales">영업</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Account Type */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">계정 구분</Label>
                    <RadioGroup defaultValue="user" className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="user" id="user" />
                        <Label htmlFor="user" className="text-sm cursor-pointer">일반 사용자</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="admin" id="admin" />
                        <Label htmlFor="admin" className="text-sm cursor-pointer">전체 관리자</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">이메일</Label>
                    <Input className="h-auto text-sm w-40" />
                  </div>

                  {/* Office Phone */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">사내 전화</Label>
                    <Input className="h-auto text-sm w-40" />
                  </div>

                  {/* Mobile Phone */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">휴대 전화</Label>
                    <Input className="h-auto text-sm w-40" />
                  </div>

                  {/* Address */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">자택주소</Label>
                    <div className="flex items-center gap-2">
                      <Input className="h-auto text-sm w-25" />
                      <Button variant="outline" size="sm" className="text-sm px-3 py-1">
                        우편번호 검색
                      </Button>
                    </div>
                  </div>

                  {/* Detailed Address */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24"></Label>
                    <Input className="h-auto text-sm flex-1 max-w-2xl" />
                  </div>

                  {/* Birthdate */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">생년월일</Label>
                    <div className="flex items-center gap-2">
                      <Input className="h-auto text-sm w-20" placeholder="년" />
                      <Input className="h-auto text-sm w-16" placeholder="월" />
                      <Input className="h-auto text-sm w-16" placeholder="일" />
                      <RadioGroup defaultValue="solar" className="flex items-center gap-3 ml-4">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="solar" id="solar" />
                          <Label htmlFor="solar" className="text-sm cursor-pointer">양력</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="lunar" id="lunar" />
                          <Label htmlFor="lunar" className="text-sm cursor-pointer">음력</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Other Info */}
                  <div className="flex items-start gap-3">
                    <Label className="text-sm text-gray-700 w-24 pt-2">기타 정보</Label>
                    <Textarea className="text-sm flex-1 max-w-2xl resize-none" rows={4} />
                  </div>

                  {/* Account Status */}
                  <div className="flex items-center gap-3">
                    <Label className="text-sm text-gray-700 w-24">계정 상태</Label>
                    <RadioGroup 
                      value={accountStatus} 
                      onValueChange={setAccountStatus}
                      className="flex items-center gap-4"
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="active" id="active" />
                        <Label htmlFor="active" className="text-sm cursor-pointer">정상</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="suspended" id="suspended" />
                        <Label htmlFor="suspended" className="text-sm cursor-pointer">일시정지</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="resign" id="resign" />
                        <Label htmlFor="resign" className="text-sm cursor-pointer">퇴사</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Resignation Details - Only shown when resign is selected */}
                  {accountStatus === "resign" && (
                    <>
                      {/* Resignation Reason */}
                      <div className="flex items-start gap-3">
                        <Label className="text-sm text-gray-700 w-24 pt-2">퇴사사유</Label>
                        <Textarea className="text-sm flex-1 max-w-2xl resize-none" rows={3} placeholder="퇴사 사유를 입력하세요" />
                      </div>

                      {/* Resignation Date */}
                      <div className="flex items-center gap-3">
                        <Label className="text-sm text-gray-700 w-24">퇴사일자</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="h-6 w-40 justify-start text-left text-sm px-1 py-0.5 rounded-none"
                            >
                              <CalendarIcon className="mr-1 h-4 w-4 text-[#1FC5A8]" />
                              {resignDate && resignDate.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '-').replace('.', '')}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={resignDate}
                              onSelect={setResignDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-8">
                  <Button 
                    className="h-9 px-6 text-sm"
                    style={{ backgroundColor: "#2A4B9B" }}
                  >
                    저장
                  </Button>
                  <Button 
                    className="h-9 px-6 text-sm"
                    style={{ backgroundColor: "#2A4B9B" }}
                  >
                    저장 후 계속 추가 +
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSubMenu === "organization" && (
          <div className="p-6">
            <h1 className="text-gray-900 mb-6">조직관리</h1>
            <div className="text-center py-12 text-gray-500">
              조직관리 페이지 준비 중입니다.
            </div>
          </div>
        )}

        {activeSubMenu === "positions" && (
          <div className="p-6">
            <h1 className="text-gray-900 mb-8">직위/직급 관리</h1>

            {/* Position Management Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm text-gray-900">직위 관리 (0)</h3>
                <Button 
                  className="h-8 px-4 text-xs" 
                  style={{ backgroundColor: "#6366F1" }}
                  onClick={() => {
                    const maxGrade = positions.length > 0 ? Math.max(...positions.map(p => p.grade)) : 0;
                    setPositions([...positions, { grade: maxGrade + 1, titles: [] }]);
                  }}
                >
                  등급 추가
                </Button>
              </div>

              {/* Position Table */}
              <div className="border border-gray-100">
                <table className="w-full text-sm">
                  <tbody>
                    {positions.map((position, index) => (
                      <tr key={position.grade} className="border-b border-gray-100 last:border-0">
                        <td className="px-4 py-3 bg-gray-50 text-gray-700 w-24">
                          {position.grade}등급
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            {position.titles.map((title, titleIndex) => (
                              <div 
                                key={titleIndex}
                                className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded flex items-center gap-1"
                              >
                                {title}
                                <button
                                  onClick={() => {
                                    const newPositions = [...positions];
                                    const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                                    newPositions[posIndex].titles = newPositions[posIndex].titles.filter((_, i) => i !== titleIndex);
                                    setPositions(newPositions);
                                  }}
                                  className="hover:bg-gray-200 rounded"
                                >
                                  <X className="h-3 w-3 text-gray-500" />
                                </button>
                              </div>
                            ))}
                            {newPositionInputs[position.grade] && (
                              <input
                                type="text"
                                autoFocus
                                placeholder="직급명 입력"
                                className="px-3 py-1 border border-gray-300 text-xs rounded w-32"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    const value = e.currentTarget.value.trim();
                                    if (value) {
                                      const newPositions = [...positions];
                                      const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                                      newPositions[posIndex].titles.push(value);
                                      setPositions(newPositions);
                                    }
                                    setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                                  } else if (e.key === 'Escape') {
                                    setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                                  }
                                }}
                                onBlur={(e) => {
                                  const value = e.currentTarget.value.trim();
                                  if (value) {
                                    const newPositions = [...positions];
                                    const posIndex = newPositions.findIndex(p => p.grade === position.grade);
                                    newPositions[posIndex].titles.push(value);
                                    setPositions(newPositions);
                                  }
                                  setNewPositionInputs({ ...newPositionInputs, [position.grade]: false });
                                }}
                              />
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 w-12">
                          <button 
                            onClick={() => setNewPositionInputs({ ...newPositionInputs, [position.grade]: true })}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Plus className="h-4 w-4 text-gray-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4">
                <Button 
                  className="h-8 px-6 text-xs" 
                  style={{ backgroundColor: "#6366F1" }}
                >
                  저장
                </Button>
              </div>
            </div>

            {/* Duty Management Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm text-gray-900">직무 관리</h3>
                <Button 
                  className="h-8 px-4 text-xs" 
                  style={{ backgroundColor: "#6366F1" }}
                  onClick={() => setShowDutyInput(true)}
                >
                  직무 추가
                </Button>
              </div>

              {/* Duty Tags */}
              <div className="border border-gray-100 p-4 min-h-[100px]">
                <div className="flex flex-wrap gap-2">
                  {duties.map((duty, index) => (
                    <div 
                      key={index}
                      className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded flex items-center gap-1"
                    >
                      {duty}
                      <button
                        onClick={() => {
                          setDuties(duties.filter((_, i) => i !== index));
                        }}
                        className="hover:bg-gray-200 rounded"
                      >
                        <X className="h-3 w-3 text-gray-500" />
                      </button>
                    </div>
                  ))}
                  {showDutyInput && (
                    <input
                      type="text"
                      autoFocus
                      placeholder="직무명 입력"
                      className="px-3 py-1 border border-gray-300 text-xs rounded w-32"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value) {
                            setDuties([...duties, value]);
                          }
                          setShowDutyInput(false);
                        } else if (e.key === 'Escape') {
                          setShowDutyInput(false);
                        }
                      }}
                      onBlur={(e) => {
                        const value = e.currentTarget.value.trim();
                        if (value) {
                          setDuties([...duties, value]);
                        }
                        setShowDutyInput(false);
                      }}
                    />
                  )}
                </div>
              </div>

              <div className="mt-4">
                <Button 
                  className="h-8 px-6 text-xs" 
                  style={{ backgroundColor: "#6366F1" }}
                >
                  저장
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeSubMenu === "work-types" && (
          <div className="p-6">
            <h1 className="text-gray-900 mb-6">근로형태</h1>

            {/* Description Text */}
            <div className="mb-6 space-y-2">
              <p className="text-xs text-black">
                직원에게 설정할 근로형태를 기본 적용항목을 선택합니다. 미혹 설정한 근로형태를 설정합니다.
              </p>
              <p className="text-xs text-black">
                근로형태 근로시간이나 근무 기준 시간의 차이를 적용합니다.
              </p>
              <p className="text-xs text-black">
                근로형태는 임직원 상세 입력하면 상세 직원 정보 항목의 근로형태를 설정할 수 있습니다.
              </p>
              <p className="text-xs text-black">
                보기 적용이나 근무일의 대상에서 문의는 등 기관의 근무를 수정 기준을 이용하실 반납니다.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mb-4">
              <Button 
                onClick={() => setActiveSubMenu("work-type-add")}
                className="h-8 px-4 text-xs bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                근로형태 추가
              </Button>
              <Button 
                className="h-8 px-4 text-xs bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                설정값 관리
              </Button>
            </div>

            {/* Work Types Table */}
            <div className="border border-gray-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-4 py-3 text-left text-gray-700">근로형태</th>
                    <th className="px-4 py-3 text-left text-gray-700">구분</th>
                    <th className="px-4 py-3 text-left text-gray-700">코드</th>
                    <th className="px-4 py-3 text-left text-gray-700">사용여부</th>
                  </tr>
                </thead>
                <tbody>
                  {workTypes.map((workType, index) => (
                    <tr key={index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-gray-900">{workType.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{workType.category}</td>
                      <td className="px-4 py-3 text-gray-700">{workType.code}</td>
                      <td className="px-4 py-3 text-gray-700">사용</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSubMenu === "work-type-add" && (
          <div className="p-6">
            {/* Header with Back Button */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveSubMenu("work-types")}
                  className="h-8 px-3 text-xs"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  뒤로가기
                </Button>
                <h1 className="text-gray-900">근로형태 추가</h1>
              </div>
            </div>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm mb-2 block">탭명칭</Label>
                  <Input placeholder="구분 이름 입력" className="h-9 text-sm" />
                </div>
                <div>
                  <Label className="text-sm mb-2 block">코드</Label>
                  <Input placeholder="코드 입력" className="h-9 text-sm" />
                </div>
                <div>
                  <Label className="text-sm mb-2 block">사용여부</Label>
                  <Select defaultValue="use">
                    <SelectTrigger className="h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="use">사용</SelectItem>
                      <SelectItem value="not-use">미사용</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Category Section */}
              <div>
                <Label className="text-sm mb-3 block">구분</Label>
                <RadioGroup value={workTypeCategory} onValueChange={setWorkTypeCategory}>
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="weekly" id="weekly" />
                    <Label htmlFor="weekly" className="text-sm cursor-pointer">주간 반복형</Label>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="selective" id="selective" />
                    <Label htmlFor="selective" className="text-sm cursor-pointer">선택적근로시간제</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="excluded" id="excluded" />
                    <Label htmlFor="excluded" className="text-sm cursor-pointer">근무시간관리 대상 제외</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Work Hours by Day */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="text-sm">근무일별 근무시간 설정</Label>
                  <a href="#" className="text-xs text-blue-600">할일근무유형보기</a>
                </div>
                <p className="text-xs text-black mb-3 space-y-2">
                  근무일별 근무시간은 할일근무유형에 이용하여 설정할 수 있습니다.
                </p>
                <p className="text-xs text-blue-600 mb-3 space-y-2">
                  [할일근무유형화면 참고이미지] 할일이미지에 근무유형을 참고할 수 사용하세요.
                </p>

                <div className="space-y-2 mb-3">
                  {["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"].map((day) => (
                    <div key={day} className="flex items-center gap-2">
                      <span className="text-sm w-16">{day}</span>
                      <Select defaultValue="regular">
                        <SelectTrigger className="h-9 text-sm flex-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="regular">근무유형선택</SelectItem>
                        </SelectContent>
                      </Select>
                      {day === "월요일" && (
                        <div className="flex items-center gap-2">
                          <Checkbox id="apply-all" />
                          <Label htmlFor="apply-all" className="text-sm cursor-pointer">모두 적용</Label>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Time Settings */}
              <div>
                <Label className="text-sm mb-3 block">근무시간 설정</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="work-1" />
                    <Label htmlFor="work-1" className="text-sm cursor-pointer">월화 토요근무 정의시 휴일근무부터 근무시간 산정</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="work-2" />
                    <Label htmlFor="work-2" className="text-sm cursor-pointer">지각부터도 정의시 휴일근무부터 근무시간 산정</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="work-3" />
                    <Label htmlFor="work-3" className="text-sm cursor-pointer">일차 토요근무 정의시 휴일근무으로 근무시간 산정</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="work-4" defaultChecked />
                    <Label htmlFor="work-4" className="text-sm cursor-pointer">주차 토요근무 정의시 휴일근무으로 근무시간 산정</Label>
                  </div>
                </div>
              </div>

              {/* Clock-out Handling */}
              <div>
                <Label className="text-sm mb-3 block">퇴근미체크시 경우의 처리</Label>
                <p className="text-xs text-black mb-3 space-y-2">
                  사용자가 퇴근체크를 하지 않은 경우, 지정일 아래의 시간을 퇴근시간으로 표시합니다. 추후 실제 퇴근체크은 근무체크으로 진행하시오.
                </p>
                <RadioGroup defaultValue="auto-3">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="auto-1" id="auto-1" />
                      <Label htmlFor="auto-1" className="text-sm cursor-pointer">제한된 퇴근시간에 퇴근을 것으로 표시로고, 미제료 표시 안함</Label>
                      <Input className="h-8 w-32 text-sm ml-2" placeholder="소요근무시간 기준으로 희수" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="auto-2" id="auto-2" />
                      <Label htmlFor="auto-2" className="text-sm cursor-pointer">제한된 퇴근시간에 퇴근을 것으로 표시로고, 미제료 표시</Label>
                      <Input className="h-8 w-32 text-sm ml-2" placeholder="소요근무시간 기준으로 희수" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="auto-3" id="auto-3" />
                      <Label htmlFor="auto-3" className="text-sm cursor-pointer">퇴근시간 표시하지 않고, 미제료 표시</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {/* Overtime Settings */}
              <div>
                <Label className="text-sm mb-3 block">연장근무 설정</Label>
                <RadioGroup value={overtimeType} onValueChange={setOvertimeType}>
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="approval-required" id="approval-required" />
                    <Label htmlFor="approval-required" className="text-sm cursor-pointer">연장근무 신청 및 승인 필요</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no-approval" id="no-approval" />
                    <Label htmlFor="no-approval" className="text-sm cursor-pointer">신청(승인)없이 연장근무 가능</Label>
                  </div>
                </RadioGroup>
                <div className="mt-3 flex items-center gap-2">
                  <Checkbox id="time-limit" />
                  <Label htmlFor="time-limit" className="text-sm cursor-pointer">다음 시간 이후부터는 신청 필요</Label>
                  <Button variant="outline" className="h-8 px-3 text-xs">
                    시간선택
                  </Button>
                </div>
              </div>

              {/* Overtime Limits */}
              <div>
                <Label className="text-sm mb-3 block">초과근무 항목</Label>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox id="weekly-limit" />
                    <Label htmlFor="weekly-limit" className="text-sm w-12">주간</Label>
                    <Input type="number" defaultValue="4" className="h-9 w-20 text-sm" />
                    <span className="text-sm">할 가 가능 뉴택근무</span>
                    <Input type="number" defaultValue="40" className="h-9 w-20 text-sm" />
                    <span className="text-sm">시간을 초과하면 알림</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Checkbox id="monthly-limit" />
                    <Label htmlFor="monthly-limit" className="text-sm w-12">월간</Label>
                    <Input type="number" defaultValue="25" className="h-9 w-20 text-sm" />
                    <span className="text-sm">할 가 가능 뉴택근무</span>
                    <Input type="number" defaultValue="168" className="h-9 w-20 text-sm" />
                    <span className="text-sm">시간을 초과하면 알림</span>
                  </div>
                </div>
              </div>

              {/* Personal Work Plan */}
              <div>
                <Label className="text-sm mb-3 block">개인근무계획 작성 여부 없구</Label>
                <p className="text-xs text-black mb-3 space-y-2">
                  매일 근무일에의 프로전 사용자들의 개인근무계획 작성 여부 여부를 선택합니다.
                </p>
                <p className="text-xs text-black mb-3 space-y-2">
                  허용 으 합니 선택하는 경우, 근무일계정시가 근무계정을 작성하지간, 근무시작일 및는 산정 근무항목의 전용 근무하여 들립니다.
                </p>
                <RadioGroup value={personalPlanRequired} onValueChange={setPersonalPlanRequired}>
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="not-required" id="not-required" />
                    <Label htmlFor="not-required" className="text-sm cursor-pointer">하용</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="required" id="required" />
                    <Label htmlFor="required" className="text-sm cursor-pointer">허용 안함</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2 pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveSubMenu("work-types")}
                  className="h-9 px-6 text-sm"
                >
                  취소
                </Button>
                <Button 
                  onClick={() => setActiveSubMenu("work-types")}
                  className="h-9 px-6 text-sm"
                  style={{ backgroundColor: "#6366F1" }}
                >
                  저장
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeSubMenu === "work-management" && (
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
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            월
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            근무일수
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            8시간/일
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            소정
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            연장
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            총 근무시간
                          </th>
                          <th className="px-4 py-2 text-left text-sm text-gray-700 border-b border-gray-100">
                            비고
                          </th>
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
                          <tr key={index} className="border-b border-gray-100 last:border-b-0">
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.month}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.workDays}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.hours}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.scheduled}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.overtime}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900">{row.total}</td>
                            <td className="px-4 py-1.5 text-sm text-gray-900"></td>
                          </tr>
                        ))}
                        <tr className="border-b border-gray-100 bg-gray-50">
                          <td className="px-4 py-1.5 text-sm text-gray-900">합계</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900">261일</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900">2,088</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900">2,088</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900">0</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900">2,088</td>
                          <td className="px-4 py-1.5 text-sm text-gray-900"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex gap-2">
                  <Button 
                    className="h-9 px-6 text-sm"
                    style={{ backgroundColor: "#2A4B9B" }}
                  >
                    저장하기
                  </Button>
                </div>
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
                            <div className="flex items-center gap-1">
                              이름
                            </div>
                          </th>
                          <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">
                            <div className="flex items-center gap-1">
                              입사일
                            </div>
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
                          <th rowSpan={2} className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">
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
                          { name: "김수현\n(rlatkdgus)", date: "2023-07-01", status: "20일", gen1: "16일", gen2: "4일", gen3: "0일", use1: "0일", use2: "4일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "10일 4시간", use8: "0일", use9: "0일", remain: "5일 4시간" },
                          { name: "김정연\n(balancing)", date: "2023-07-01", status: "16일", gen1: "16일", gen2: "0일", gen3: "0일", use1: "7일", use2: "0일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "4일 4시간", use8: "0일", use9: "0일", remain: "4일 4시간" },
                          { name: "오정민\n(jwori)", date: "2023-07-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "0일", use2: "3일", use3: "0일", use4: "4일", use5: "0일", use6: "0일", use7: "1일", use8: "3일", use9: "0일", remain: "0일" },
                          { name: "신현진\n(shjin04)", date: "2023-07-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "10일", use2: "0일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "4일", use8: "0일", use9: "0일", remain: "5일" },
                          { name: "박지영\n(flyingtk)", date: "2023-10-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "5일", use2: "3일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "5일 4시간", use8: "0일", use9: "0일", remain: "5일 4시간" },
                          { name: "이다혜\n(daHye123)", date: "2023-12-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "4일", use2: "3일", use3: "0일", use4: "10일", use5: "0일", use6: "0일", use7: "7일 4시간", use8: "0일", use9: "0일", remain: "4일 4시간" },
                          { name: "김유나\n(yyyuna2005)", date: "2022-07-03", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "2일", use2: "3일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "12일", use8: "4시간", use9: "0일", remain: "2일" },
                          { name: "유은모\n(shimin9915)", date: "2022-07-03", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "4일", use2: "3일", use3: "0일", use4: "1일", use5: "0일 4시간", use6: "0일", use7: "4일", use8: "0일", use9: "0일", remain: "0일" },
                          { name: "홍동욱\n(hwarang20)", date: "2022-04-11", status: "19일", gen1: "16일", gen2: "0일", gen3: "0일", use1: "0일", use2: "0일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "0일", use8: "0일", use9: "0일", remain: "10일" },
                          { name: "이상민\n(ialla1994mr)", date: "2022-08-01", status: "19일", gen1: "16일", gen2: "3일", gen3: "0일", use1: "7일", use2: "3일", use3: "0일", use4: "0일", use5: "0일", use6: "0일", use7: "9일", use8: "0일", use9: "0일", remain: "0일" },
                        ].map((row, index) => (
                          <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                            <td className="px-3 py-2 text-gray-900 border-r border-gray-200 whitespace-pre-line">{row.name}</td>
                            <td className="px-3 py-2 text-gray-900 border-r border-gray-200">{row.date}</td>
                            <td className="px-3 py-2 text-gray-900 border-r border-gray-200">{row.status}</td>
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
        )}

        {activeSubMenu === "hr-settings" && (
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
                        서울
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="model" id="work-model" className="h-4 w-4" />
                      <Label htmlFor="work-model" className="text-xs text-gray-700 cursor-pointer">
                        모델
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Work Code Settings */}
                <div className="mb-6">
                  <h3 className="text-sm text-gray-900 mb-3">근무코드 편집</h3>
                  
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">모든 표준 근무 근무코드를 설정합니다. 근무시간 표준 여부는 시설을 토대로 근무 여부와 업무 조회시시간 적용됩니다. 사용하기 않은 근무코드를 명확하기 위해서는 먼저 근무가 생성되어 있습니다.</p>
                  </div>

                  <div className="mb-4">
                    <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                      + 근무코드 추가
                    </button>
                  </div>

                  {/* Work Code Table */}
                  <div className="border border-gray-100 overflow-hidden mb-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무코드</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무시간 표준 여부</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">사용여부</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정 / 삭제</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          {[
                            { code: "기본근무", standard: "모름", use: "사용", editable: true },
                            { code: "휴무", standard: "부출", use: "사용", editable: true },
                            { code: "휴일", standard: "부출", use: "사용", editable: true },
                            { code: "야근", standard: "모름", use: "사용", editable: true },
                            { code: "야간", standard: "모름", use: "사용", editable: true },
                            { code: "출장", standard: "모름", use: "사용", editable: true },
                            { code: "교육기", standard: "모름", use: "사용", editable: true },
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
                  <h3 className="text-sm text-gray-900 mb-3">선택 출퇴근시 설정</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="flexible-schedule" />
                      <Label htmlFor="flexible-schedule" className="text-xs text-gray-700 cursor-pointer">
                        출근일정관리자소
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="substitute-work" />
                      <Label htmlFor="substitute-work" className="text-xs text-gray-700 cursor-pointer">
                        대체근무
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="work-time-calc" />
                      <Label htmlFor="work-time-calc" className="text-xs text-gray-700 cursor-pointer">
                        근무시간 정산기
                      </Label>
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                      + 추가 추가
                    </button>
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="mb-8">
                  <h3 className="text-sm text-gray-900 mb-4">알림 기본 설정</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">근로관리의 퇴사자를각 설정중 조회권한을의 <span className="text-red-600">모든</span> 알림을 설정합니다.</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Checkbox id="notification-resign" defaultChecked />
                      <Label htmlFor="notification-resign" className="text-xs text-gray-700 cursor-pointer">
                        로온 사용자
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="notification-manager" defaultChecked />
                      <Label htmlFor="notification-manager" className="text-xs text-gray-700 cursor-pointer">
                        근로관리자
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
                          소속조직관리자
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="parent" id="manager-parent" />
                        <Label htmlFor="manager-parent" className="text-xs text-gray-700 cursor-pointer">
                          상위조직관리자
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
                  <h3 className="text-sm text-gray-900 mb-4">근무시간 중복 판단</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">근로관리의 표시를 근무시간의 공유 각 조회 시 단위로 선택합니다. 근무 누수까지간단도 선택 표시된��간 종복됩니다.</p>
                    <p className="text-xs">예) 조직보관리자 : 오시간 10초 30초, 근로관리자 : 오시간 10초</p>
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
                  <h3 className="text-sm text-gray-900 mb-4">PC 자동출퇴 기능</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">사용자별 계정의 최근실시간을 기준으로 출퇴시간 통충 충 설정에 따라 사용동까 PC를 자동으로 종복하는 기능입니다</p>
                    <p className="text-xs">- PC자동 출충 기능은 사용자가 하이씨즌은 메신저를 설정하여 기능연산 및 사용표를 설정하기 위해허시 입니다.</p>
                    <p className="text-xs">- PC자동 출충 기능은 (메신저간 PC 전원 상태간 출근 종료를 후측하여, 관리 여때 자체로 발생하는 PC각 자동으로 종복하는 기능입니다.</p>
                    <p className="text-xs">- PC자동 출퇴 기능은 (메신저간 P는 설정되어 사용자간 근무 종료하여 출퇴각, 출초 여때 PC각 자동으로 사용을 수 있습니다.</p>
                    <p className="text-xs">- 근로관리가 선택적 근로시간산 경우 그 선택기간 동안다간 PC각 자동충퇴각 기능을 사용을 수 있습니다.</p>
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
                  <h3 className="text-sm text-gray-900 mb-4">휴가 발생 관리</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">입사일 당해 년도 가정으로부터 발생하는 '입사년 발생' 등특별하 '사용 조건'을 프로그램으로 발생합니다</p>
                    <p className="text-xs">- 조직에 숙성된 입사일간 입사별간 입사 내슈업는 슈가가 입사단시 발생합니다</p>
                    <p className="text-xs">- 내슈업는 휴가 명칭 가깨으로부터 요일업는 휴가 명칭입습 슈가명칭습 입사입별는 (근속 프동 상태로 형성 및 반가 가중에 '발생이 슈가를 가중를</p>
                    <p className="text-xs">- 내슈습 입사를 설정 사용의 조직별 슈가로 발생속 PC 프는 당슈입별으로부터 슈가습니다</p>
                  </div>

                  <RadioGroup value={leaveAccrualType} onValueChange={setLeaveAccrualType} className="mb-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="annual" id="leave-annual" />
                      <Label htmlFor="leave-annual" className="text-xs text-gray-700 cursor-pointer">
                        연차별 기준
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
                    <Label className="text-xs text-gray-700 mb-2 block">연차별</Label>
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
                    <h4 className="text-xs text-gray-900 mb-3">연차별 휴가수</h4>
                    <div className="mb-4">
                      <button className="text-xs text-blue-600 hover:underline">직급별 설정에 대한간 가중관속도</button>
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
                    <h4 className="text-xs text-gray-900 mb-3">1년차 추가 가능 부여 설정</h4>
                    <div className="mb-4 text-black space-y-2">
                      <p className="text-xs">근속 기간이 1년 미만인 근로자에게는 입사일자의 기준으로 3개월 다까지 다까지 1업 대해당된다 다 발생합니다. '다름은 설적'</p>
                      <p className="text-xs">1년차 추가까지는 입사입습 다까기로속 1년 대결을 기준으로 다중급는 이슈습업는 사용하안 입력하여 다중급업는 연간습니다.</p>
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

                    {/* 휴가발령단 출력설정 */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-xs text-gray-700">- 휴가발령단 출력설정 :</span>
                      <Select defaultValue="use">
                        <SelectTrigger className="h-8 w-48 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="use">휴가발령단 사용</SelectItem>
                          <SelectItem value="not-use">사용 안 함</SelectItem>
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
                    <p className="text-xs">휴가 종류는 인정되는 휴가명을 인정되는 것십니습니다</p>
                    <p className="text-xs">휴가 종류는 근가름는 인정의 슈가 담중 만가 가중입니다 가능습 담가 않습의 업무 설정 가중는 만가 슈문습습니다</p>
                  </div>

                  <div className="mb-4">
                    <button className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                      + 추가(권한)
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
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">반차여부 차감여부</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">생산여부</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">시간제 휴가 차감되는</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정 / 삭제</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          {[
                            { name: "연차", use: "사용", halfDay: "가능 인정", production: "승인 필요", timeBase: "미반영", editable: true },
                            { name: "차상", use: "사용", halfDay: "가능 인정", production: "승인 필요", timeBase: "미반영", editable: true },
                            { name: "공공", use: "사용", halfDay: "가능 인정", production: "승인 공지 가능", timeBase: "1시간", editable: true },
                            { name: "휴가", use: "사용", halfDay: "가능 인정", production: "승인 공지 가능", timeBase: "1시간", editable: true },
                            { name: "훈장", use: "사용", halfDay: "가능 인정", production: "승인 공지 가능", timeBase: "1시간", editable: true },
                            { name: "훈적", use: "사용", halfDay: "가능", production: "승인 공지 가능", timeBase: "4시간", editable: true },
                            { name: "대휴", use: "사용", halfDay: "가능 인정", production: "승인 공지 가능", timeBase: "4시간", editable: true },
                            { name: "근속휴가", use: "사용", halfDay: "가능 인정", production: "승인 공지 가능", timeBase: "미반영", editable: true },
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
                </div>

                {/* 시간제 휴가 운영 설정 */}
                <div>
                  <h3 className="text-sm text-gray-900 mb-4">시간제 휴가 운영 설정</h3>
                  
                  {/* 1일 최대 허용 시간 */}
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-xs text-gray-700">- 1일 최대 허용 시간 :</span>
                    <RadioGroup defaultValue="unlimited" className="flex items-center gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="4hours" id="hourly-4hours" />
                        <Label htmlFor="hourly-4hours" className="text-xs text-gray-700 cursor-pointer">
                          4시간
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="24hours" id="hourly-24hours" />
                        <Label htmlFor="hourly-24hours" className="text-xs text-gray-700 cursor-pointer">
                          24시간
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unlimited" id="hourly-unlimited" />
                        <Label htmlFor="hourly-unlimited" className="text-xs text-gray-700 cursor-pointer">
                          제한없음
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* 사용 제한 */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs text-gray-700">- 사용 제한 :</span>
                    <RadioGroup defaultValue="unlimited-usage" className="flex items-center gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="time-restricted" id="usage-time-restricted" />
                        <Label htmlFor="usage-time-restricted" className="text-xs text-gray-700 cursor-pointer">
                          출근 및 퇴근시간과 불여시간 사용
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unlimited-usage" id="usage-unlimited" />
                        <Label htmlFor="usage-unlimited" className="text-xs text-gray-700 cursor-pointer">
                          제한없음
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

                {/* Leave Transfer Management */}
                <div>
                  <h3 className="text-sm text-gray-900 mb-4">연차유동 관리</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">근로기준법에 있는 인정에 소멸업는 연차는 소멸가 설명됩니다.</p>
                    <p className="text-xs">남은 인정 만간는 다간 기깨가지는 이슈가간를 입습으로 이슈습을 습습급을 습가를 만가 속으로 인중을 인정가 기중합니다.</p>
                  </div>

                  <RadioGroup value={leaveTransfer} onValueChange={setLeaveTransfer}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="use" id="transfer-use" />
                      <Label htmlFor="transfer-use" className="text-xs text-gray-700 cursor-pointer">
                        사용
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="not-use" id="transfer-not-use" />
                      <Label htmlFor="transfer-not-use" className="text-xs text-gray-700 cursor-pointer">
                        사용 안 함
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Annual Leave Reminder Settings */}
                <div className="mt-8">
                  <h3 className="text-sm text-gray-900 mb-4">연차촉진 알림 설정</h3>
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">연차촉진기간이 도래하면 설정값 알림이 따라 관리자에게 요구는 알림을 발송합니다.</p>
                    <p className="text-xs">사용자별 숙수 설정속 연차의 솔급 숙수 담당 가중입니다 가중간 당명간 습급 속간의 담가 이담급 습가를 알림이 따라 알습을 발송습니다.</p>
                    <p className="text-xs">연차촉진 알습의 설정 흐르가연수성어간 ��개년 기수르부터 설정의 획수시간, 솔습한 습습습 연계년 가습 습습 가간을 채습합니다.</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xs text-gray-900 mb-3">연차촉진 알림</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-700">- 1차 촉진 알림: 연차소멸 6개월 전 :</span>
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
                        <span className="text-xs text-gray-700">- 2차 촉진 알림: 연차소멸 2개월 전 :</span>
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
                        <span className="text-xs text-gray-700">- 사용계획 작성 알림: 촉진메일 발송일부터 :</span>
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

                  <div className="mb-6">
                    <h4 className="text-xs text-gray-900 mb-3">클라촉진 알림</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-700">- 1차 촉진 알림: 클라소멸 3개월 전 :</span>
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
                        <span className="text-xs text-gray-700">- 2차 촉진 알림: 클라소멸 1개월 전 :</span>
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
                        <span className="text-xs text-gray-700">- 사용계획 작성 알림: 촉진메일 발송일부터 :</span>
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
                    <p className="text-xs">출퇴근, 근퇴근, 근태체크 총칭을 출퇴근이라고 합니다. 출퇴근 체크 이외의 근무체크(근무상당일에서 설정하는 출근 체크 이동은 모든 체크 수단에서 체크할 수 있습니다.</p>
                    <p className="text-xs">메신저/웹 체크 시 IP제한 여부 - 메신저 또는 웹 체크 시 IP제한으로 설정한 IP주소에서만 근무체크 가능하도록 설정합니다. IP주���는 근무 주소에서 등록할 수 있습니다.</p>
                    <p className="text-xs">메신저 자동출근은 체크 사용 여부 - 메신저 자동출근은 체크 자동출 입력하면, 메신저 로그인/로그아웃 시 자동으로 출근/퇴근 체크합니다.</p>
                    <p className="text-xs">사용할 PC메신저의 포트 근태일에서 근태체크를 적성의 1회 설정해야 합니다. 설정한 디바이스로 근태체크를 보정할 수 있으며, 변경한 다음 날부터 설치 근태체크에 적용됩니다.</p>
                  </div>

                  {/* 출근 체크를 수단 */}
                  <div className="mb-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xs text-gray-700 whitespace-nowrap">- 출근 체크를 수단 :</span>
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
                        <div className="flex items-center space-x-2">
                          <Checkbox id="checkin-device" defaultChecked />
                          <Label htmlFor="checkin-device" className="text-xs text-gray-700 cursor-pointer">
                            근로기기(세틀칸스)
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 퇴근 체크를 수단 */}
                  <div className="mb-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xs text-gray-700 whitespace-nowrap">- 퇴근 체크를 수단 :</span>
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
                        <div className="flex items-center space-x-2">
                          <Checkbox id="checkout-device" defaultChecked />
                          <Label htmlFor="checkout-device" className="text-xs text-gray-700 cursor-pointer">
                            근로기기(세틀칸스)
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
                            제약없이 체크
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* 연동기기 설정 */}
                  <div className="mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-xs text-gray-700">- 연동기기 설정 :</span>
                      <p className="text-xs text-gray-700">채틀, 챔스 등의 외부 근태기기와의 연동을 통한 근태체크여부는 근무상소를 통 설정합니다.</p>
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
                  <p className="text-xs text-gray-700 mb-3">근무장소를 IP라역, GPS범위, 외부근무기기 연동여부를 설정할 수 있습니다.</p>
                  
                  <Button className="h-8 px-4 text-xs mb-4" style={{ backgroundColor: "#2A4B9B" }}>
                    + 장소 등록
                  </Button>

                  {/* Work Location Table */}
                  <div className="mb-8">
                    <div className="border border-gray-200">
                      <table className="w-full border-collapse">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근무 장소</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">IP주소</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">GPS좌표</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">외부근무기기</th>
                            <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">수정/삭제</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          <tr>
                            <td colSpan={5} className="px-3 py-8 text-center text-gray-400 text-xs">
                              등록된 장소가 없습니다.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* External Work Permission Settings */}
                  <div>
                    <h3 className="text-sm text-gray-900 mb-4">외부 근무 허용 설정</h3>
                    
                    <div className="mb-6 text-black space-y-2">
                      <p className="text-xs">외부 근무 허용 설정은 IP주소, GPS정소,외부 정보 모두 해당수하지 않아 근무체크를 습 있습니다. (해사안/집터및 기가정능은 중이)</p>
                      <p className="text-xs">또는 외부근무소를 숙이 아더리도 근무체크를 허용할 사용자를 지정하여 사용하여요.</p>
                      <p className="text-xs">외사용은는 사용자간 근무정소를 챔스와 같은 외부의 근태기크 정소상 포정을 사용하여 근무체크를 수 있습니다.</p>
                      <p className="text-xs" style={{ color: "#2A4B9B" }}>- 허지정보 (A.GPS)으로 설정 시 외부 근무 허용 사용지에게 허지정보 이용 동의 안내를 정상기. 동의한 사용에게만 외부근무(GPS) 허기를 습습니다.</p>
                      <p className="text-xs" style={{ color: "#2A4B9B" }}>허지정보 (A.GPS)으로 설정된 외부지의 근무지를 회사전 입지지 의뢰기 정상의 연구를 고사바니다. 기출중게 고시바니다. 중심업까 상정를니다.</p>
                      <p className="text-xs" style={{ color: "#2A4B9B" }}>허정지근은 강제지 일리지 사중지 업허지 허지 정기 정동 재업기 정버기 중집니다. 중심 상정를니다.</p>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-700">- 허용 여부 설정 :</span>
                        <RadioGroup defaultValue="basic-allow" className="flex items-center gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="allow-all" id="allow-all" />
                            <Label htmlFor="allow-all" className="text-xs text-gray-700 cursor-pointer">
                              모두 허용
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="basic-allow" id="basic-allow" />
                            <Label htmlFor="basic-allow" className="text-xs text-gray-700 cursor-pointer">
                              기본 허용
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="not-allow" id="not-allow" />
                            <Label htmlFor="not-allow" className="text-xs text-gray-700 cursor-pointer">
                              허용 안 함
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-700">- 허용 대상자 설정 :</span>
                        <span className="text-xs text-gray-700">대상자 0 명</span>
                        <Button className="h-7 px-3 text-xs" style={{ backgroundColor: "#6B7280", color: "white" }}>
                          설정
                        </Button>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-700">- 허자정보 사용 설정 :</span>
                        <RadioGroup defaultValue="not-use" className="flex items-center gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="use" id="location-use" />
                            <Label htmlFor="location-use" className="text-xs text-gray-700 cursor-pointer">
                              사용
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="not-use" id="location-not-use" />
                            <Label htmlFor="location-not-use" className="text-xs text-gray-700 cursor-pointer">
                              사용 안 함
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
                </div>
              </div>
            )}

            {activeSettingsTab === "holiday" && (
              <div className="max-w-6xl">
                <div>
                  <h3 className="text-sm text-gray-900 mb-3">일일근무규칙</h3>
                  
                  <div className="mb-4 text-black space-y-2">
                    <p className="text-xs">출근에서 퇴근까지 하루 단일의 근무규칙을 설정합니다. 여기서 설정한 근무규칙 코드는 가가의 근무표를 모든 근무체크를 설정할 수 있습니다.</p>
                    <p className="text-xs">1개의 기본규칙은 삭제할 수 없으며, 출퇴일을 수 있습니다. 출퇴일하는 근무표의 삭제/적용 기본규칙은 변경되어 적용됩니다.</p>
                  </div>

                  <Button className="h-8 px-4 text-xs mb-4" style={{ backgroundColor: "#2A4B9B" }}>
                    + 근무규칙 추가
                  </Button>

                  {/* Daily Work Rules Table */}
                  <div className="mb-8">
                    <div className="border border-gray-200">
                      <table className="w-full border-collapse">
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
                            { code: "성근제", name: "8시출근", start: "08:00", end: "17:00", use: "사용", isDefault: true },
                            { code: "야간", name: "고닉.야간", start: "19:00", end: "07:00(+1)", use: "사용", isDefault: false },
                            { code: "주간", name: "고닉.주간", start: "07:00", end: "19:00", use: "사용", isDefault: false },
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
                    <p className="text-xs">재택근무 허용근무는 출퇴근은 근무, 하루 중 사용자가 근태방식서 출퇴근 재택 근무방식서 출퇴근 체크할 수 있습니다.</p>
                    <p className="text-xs">또를 근무상는 사용자 앞의의 수요 사앰들 수 있으며, 탈잉인 활잉의 활잉내 앞의근거 조기를 수 지추돌락이 사용합니다.</p>
                    <p className="text-xs">하루 대상자 설정을 별경한 설정 등록한 이전 근무재는 조기하려면 설정 1일 지중를 수 사용 가능합니다.</p>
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
                        <Label htmlFor="allow-all" className="text-xs text-gray-700 cursor-pointer">
                          모두 허용
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="individual" id="remote-individual" />
                        <Label htmlFor="individual" className="text-xs text-gray-700 cursor-pointer">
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
                    <p className="text-xs">임직원의 급여 내역을 관리하고, 사용자에게 급여명세서를 교부할 수 있습니다.</p>
                    <p className="text-xs">급여기능 급여내역을 수정으로 변경할계를 통해 급여기능 출금할 수 있습니다.</p>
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
                    <p className="text-xs">전자적 대상 전자계약을 생성하고 조회할 수 있습니다.</p>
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
                    <p className="text-xs">인사 관련 증명서를 생성하고 발급할 수 있습니다.</p>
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
                    <p className="text-xs">출퇴 시간동안 PC 출퇴정보 알을 정응 이석으로 간주하여, 이석 시간에 대한 사유을 승인하고, 소정 내용과 따라 근무시간 또는 휴가시간으로 처리되도록 할 수 있습니다. 근무시간 또는 휴가시간으로 할 수 있습니다.</p>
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
        )}
      </main>

      {/* Profile Picture Bulk Upload Dialog */}
      <Dialog open={showProfileUploadDialog} onOpenChange={setShowProfileUploadDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-gray-900">프로필 사진 일괄 등록</DialogTitle>
            <DialogDescription className="sr-only">
              프로필 사진을 압축파일로 일괄 등록할 수 있습니다.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Instructions */}
            <div className="space-y-2 text-sm text-gray-700">
              <p>압축파일 프로필 사진을 일괄등록할 수 있습니다.</p>
              <p>
                등록 기준 ID 또는 사번으로 선택하여, 등록할 이미지의 파일이름을 기준에 따라 저장한 후, zip파일로 만들어 등록하세요.
              </p>
              <p>
                등록 가능한 이미지 종류는 jpeg, jpg, gif, png, bmp이며, 최대 권장 사이즈는 330x330px(10MB미만)입��다.
              </p>
            </div>

            {/* Upload Criteria Radio Group */}
            <div className="pt-4">
              <Label className="text-sm text-gray-700 mb-3 block">등록 기준</Label>
              <RadioGroup value={uploadCriteria} onValueChange={setUploadCriteria}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="id" id="upload-id" />
                    <Label htmlFor="upload-id" className="text-sm text-gray-700 cursor-pointer">
                      ID를 기준으로 등록
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="employeeNumber" id="upload-employee" />
                    <Label htmlFor="upload-employee" className="text-sm text-gray-700 cursor-pointer">
                      사번을 기준으로 등록
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* File Upload Field */}
            <div className="pt-4">
              <Label className="text-sm text-gray-700 mb-3 block">이미지zip 파일 등록</Label>
              <div className="flex items-center gap-3">
                <Input
                  type="text"
                  placeholder="대상파일을 선택하세요(*.zip)"
                  className="flex-1 h-9 text-sm"
                  readOnly
                />
                <button className="text-sm text-[#1FC5A8] hover:underline whitespace-nowrap">
                  불러오기
                </button>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              onClick={() => setShowProfileUploadDialog(false)}
              className="rounded-none"
            >
              닫기
            </Button>
            <Button
              style={{ backgroundColor: "#2A4B9B" }}
              className="text-white hover:opacity-90 rounded-none"
            >
              등록
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
