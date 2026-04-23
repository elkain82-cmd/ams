import { useState } from "react";
import { Search, ChevronDown, UserCircle, Camera, X, CalendarIcon } from "lucide-react";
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

export function EmployeesPage() {
  const [activeTab, setActiveTab] = useState("list");
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [accountStatus, setAccountStatus] = useState("active");
  const [joinDate, setJoinDate] = useState<Date>();
  const [resignDate, setResignDate] = useState<Date>();
  const [showProfileUploadDialog, setShowProfileUploadDialog] = useState(false);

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
  );
}
