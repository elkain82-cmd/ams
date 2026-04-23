import { useState } from "react";
import {
  Plus,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Archive,
  Send,
  Eye,
  Share2,
  Save,
  Settings,
  ListTodo,
  ChevronDown,
  ChevronRight,
  UserCog,
  Trash2,
  HelpCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ApprovalSettings } from "./ApprovalSettings";
import { FormManagement } from "./FormManagement";
import { ApprovalAdmin } from "./ApprovalAdmin";

export function ApprovalPage() {
  const [activeMenu, setActiveMenu] = useState("waiting");
  const [showArchived, setShowArchived] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "in-progress-docs",
  ]);
  
  // 기본 설정 상태
  const [sGrade, setSGrade] = useState("s-grade-pro-director");
  const [bGrade, setBGrade] = useState("7-grade");
  const [autoDeleteDays, setAutoDeleteDays] = useState("7-days");
  const [companyCode, setCompanyCode] = useState("HY");
  
  // 문서 번호 설정 상태
  const [useCompanyCode, setUseCompanyCode] = useState("use");
  const [serialNumberType, setSerialNumberType] = useState("same-drafter");
  const [docRegisterTime, setDocRegisterTime] = useState("year-month-8digit");
  const [outputNumberFormat, setOutputNumberFormat] = useState("4digit");
  
  // SMS 발번 설정 상태
  const [smsEnabled, setSmsEnabled] = useState("use");
  const [smsMethod, setSmsMethod] = useState("split");
  
  // 추가 설정 상태
  const [allowExpiredExtension, setAllowExpiredExtension] = useState("not-allow");
  const [allowPreApproval, setAllowPreApproval] = useState("not-allow");
  const [allowAgreementComplete, setAllowAgreementComplete] = useState("not-allow");
  const [allowDelegation, setAllowDelegation] = useState("not-allow");
  const [substituteApproval, setSubstituteApproval] = useState("use");
  const [deferredApproval, setDeferredApproval] = useState("use");
  const [additionalApproval, setAdditionalApproval] = useState("not-allow");
  const [allowAgreementReject, setAllowAgreementReject] = useState("not-allow");
  const [allowApprovalDelegate, setAllowApprovalDelegate] = useState("not-allow");
  const [viewCompletedTiming, setViewCompletedTiming] = useState("on-complete");
  
  // 추가 설정 상태 2
  const [contentEdit, setContentEdit] = useState("drafter-only");
  const [fileAddDelete, setFileAddDelete] = useState("allow");
  const [viewDepartment, setViewDepartment] = useState("not-allow");
  const [draftCancel, setDraftCancel] = useState("document-delete");
  const [approvalOpinion, setApprovalOpinion] = useState("allow");
  const [agreementLineChange, setAgreementLineChange] = useState("agreement-writer");
  const [routingChange, setRoutingChange] = useState("routing-writer");
  const [processChange, setProcessChange] = useState("process-writer");

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const menuStructure = [
    {
      id: "in-progress-docs",
      label: "진행 중인 문서",
      icon: ListTodo,
      children: [
        { id: "all", label: "전체", icon: FileText, count: 1 },
        { id: "waiting", label: "대기", icon: CheckCircle2 },
        { id: "confirmed", label: "확인", icon: CheckCircle2 },
        { id: "scheduled", label: "예정", icon: Clock },
        { id: "in-progress", label: "진행", icon: FileText, count: 1 },
      ],
    },
    {
      id: "document-box",
      label: "문서함",
      icon: Archive,
      children: [
        { id: "final-approval", label: "전체", icon: CheckCircle2 },
        { id: "draft", label: "기안", icon: Send },
        { id: "approval", label: "결재", icon: CheckCircle2 },
        { id: "received", label: "수신", icon: Archive },
        { id: "shared", label: "회람/공조", icon: Share2 },
        { id: "rejected", label: "반려", icon: XCircle },
      ],
    },
    {
      id: "temp-saved",
      label: "임시저장",
      icon: Save,
      children: [],
    },
    {
      id: "settings",
      label: "설정",
      icon: Settings,
      children: [],
    },
    {
      id: "admin-settings",
      label: "관리자 설정",
      icon: UserCog,
      children: [
        { id: "basic-settings", label: "기본 설정", icon: Settings },
        { id: "form-management", label: "양식함 관리", icon: FileText },
        { id: "final-doc-register", label: "전체 문서 등록", icon: FileText },
        { id: "delete-doc-register", label: "삭제 문서 등록", icon: Trash2 },
        { id: "long-term-admin", label: "전자결재 관리자", icon: UserCog },
      ],
    },
  ];

  // 문서 목록 데이터
  const documents = [
    {
      id: 1,
      number: "HY-전자-2025T105...",
      title: "출가 신청(윤성호) - 2025년 11월 2일호~2025년 11월 2일(반일차/오전)",
      author: "윤성호",
      draftDate: "2025-11-05",
      docDate: "2025-11-06",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 2,
      number: "HY-전자-2025T105...",
      title: "출가 신청(윤성호) - 2025년 12월 17일~2025년 12월 17일(반일차/오전)",
      author: "윤성호",
      draftDate: "2025-11-05",
      docDate: "2025-11-06",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 3,
      number: "HY-전자-2025T105...",
      title: "출가 신청(윤성호) - 2025년 11월 7일(반일차/반차)",
      author: "윤성호",
      draftDate: "2025-11-05",
      docDate: "2025-11-06",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 4,
      number: "HY-전자-2025T105...",
      title: "출가 신청(윤성호) - 2025년 11월 5일(반일차/반차)",
      author: "윤성호",
      draftDate: "2025-11-05",
      docDate: "2025-11-05",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 5,
      number: "HY-전자-2025T105...",
      title: "출가 신청(윤성호) - 2025년 11월 14일(반일차/반차)",
      author: "오담열",
      draftDate: "2025-11-03",
      docDate: "2025-11-03",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 6,
      number: "HY-전자-2025T105...",
      title: "출가 신청(김주국) - 2025년 11월 3일(반일차/반차)",
      author: "김주국",
      draftDate: "2025-11-03",
      docDate: "2025-11-03",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 7,
      number: "HY-전자-2025T105...",
      title: "출가 신청(이부용) - 2025년 11월 14일(반일차/반차)",
      author: "이부용",
      draftDate: "2025-11-03",
      docDate: "2025-11-03",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 8,
      number: "HY-전자-2025T105...",
      title: "출가 신청(장동준) - 2025년 11월 3일~2025년 11월 4일(종일/2일)",
      author: "장동준",
      draftDate: "2025-11-03",
      docDate: "2025-11-03",
      docType: "출가신청서",
      status: "진행",
    },
    {
      id: 9,
      number: "HY-전자-2025T051...",
      title: "출가 신청(장동준) - 2025년 10월 31일(반일차/오전)",
      author: "장동준",
      draftDate: "2025-10-31",
      docDate: "2025-10-31",
      docType: "출가신청서",
      status: "진행",
    },
  ];

  const totalDocuments = 655;
  const currentPage = 1;
  const totalPages = 41;

  return (
    <div className="flex h-[calc(100vh-64px)] bg-white">
      {/* Left Sidebar */}
      <aside className="w-56 border-r border-gray-100 bg-white flex flex-col">
        {/* Title with Icon */}
        <div className="flex items-center gap-2 py-4 px-6 flex-shrink-0">
          <FileText className="h-4 w-4" style={{ color: "#2A4B9B" }} />
          <h2 className="text-sm" style={{ color: "#2A4B9B" }}>
            전자결재
          </h2>
        </div>

        {/* Separator */}
        <div className="px-4 mb-2 flex-shrink-0">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Approval Compose Button + Folders (스크롤 가능 영역) */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
          <Button
            className="w-full mb-4 text-white"
            style={{ backgroundColor: "#2A4B9B" }}
          >
            작성하기
          </Button>

          <nav className="space-y-1">
            {menuStructure.map((section, index) => {
              const SectionIcon = section.icon;
              const isExpanded = expandedSections.includes(section.id);
              const hasChildren = section.children && section.children.length > 0;

              return (
                <div key={section.id} className="space-y-1">
                  {/* Admin Separator */}
                  {section.id === "admin-settings" && (
                    <div className="pt-4 pb-2">
                      <div className="border-b border-gray-200"></div>
                    </div>
                  )}

                  {/* Section Header */}
                  <button
                    onClick={() => {
                      if (hasChildren) {
                        toggleSection(section.id);
                      } else {
                        setActiveMenu(section.id);
                      }
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-2">
                      {hasChildren ? (
                        isExpanded ? (
                          <ChevronDown className="h-4 w-4" style={{ color: "#6B7280" }} />
                        ) : (
                          <ChevronRight className="h-4 w-4" style={{ color: "#6B7280" }} />
                        )
                      ) : (
                        SectionIcon && (
                          <SectionIcon
                            className="h-4 w-4"
                            style={{
                              color: activeMenu === section.id ? "#2A4B9B" : "#6B7280",
                            }}
                          />
                        )
                      )}
                      <span
                        className="text-sm"
                        style={{
                          color: activeMenu === section.id ? "#2A4B9B" : "#374151",
                        }}
                      >
                        {section.label}
                      </span>
                    </div>
                  </button>

                  {/* Children Items */}
                  {hasChildren && isExpanded && (
                    <div className="ml-4 space-y-1">
                      {section.children.map((child) => {
                        const ChildIcon = child.icon;
                        const isActive = activeMenu === child.id;

                        return (
                          <button
                            key={child.id}
                            onClick={() => setActiveMenu(child.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                              isActive ? "" : "hover:bg-gray-50"
                            }`}
                            style={isActive ? { backgroundColor: "#F0F4FB" } : {}}
                          >
                            <div className="flex items-center gap-2">
                              {ChildIcon && (
                                <ChildIcon
                                  className="h-4 w-4"
                                  style={{
                                    color: isActive ? "#2A4B9B" : "#6B7280",
                                  }}
                                />
                              )}
                              <span
                                className="text-sm"
                                style={{
                                  color: isActive ? "#2A4B9B" : "#374151",
                                }}
                              >
                                {child.label}
                              </span>
                            </div>
                            {child.count && child.count > 0 && (
                              <Badge
                                className="text-xs text-white"
                                style={{ backgroundColor: "#1FC5A8" }}
                              >
                                {child.count}
                              </Badge>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* 기본 설정 페이지 */}
        {activeMenu === "basic-settings" ? (
          <div className="flex-1 overflow-auto px-6 py-6">
            <h1 className="text-lg mb-8">기본 설정</h1>

            {/* 보안 등급별 열람 설정 */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm">보안 등급별 열람 설정</h2>
                <HelpCircle className="h-4 w-4 text-gray-400" />
              </div>

              <div className="space-y-3">
                {/* S등급 */}
                <div className="flex items-center border-b border-gray-100 pb-3">
                  <div className="w-24 text-sm text-gray-700">S등급</div>
                  <div className="flex-1">
                    <p className="text-xs text-black">기안 실에 결재문 관찰자를 문서 열람</p>
                  </div>
                </div>

                {/* A등급 */}
                <div className="flex items-center border-b border-gray-100 pb-3">
                  <div className="w-24 text-sm text-gray-700">A등급</div>
                  <div className="flex-1 flex items-center gap-2">
                    <p className="text-xs text-black">결재 완료 후 직위</p>
                    <Select value={sGrade} onValueChange={setSGrade}>
                      <SelectTrigger className="w-48 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="s-grade-pro-director">S등급(프로.디렉)</SelectItem>
                        <SelectItem value="other">기타</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-black">이상 기록 열람</p>
                  </div>
                </div>

                {/* B등급 */}
                <div className="flex items-center border-b border-gray-100 pb-3">
                  <div className="w-24 text-sm text-gray-700">B등급</div>
                  <div className="flex-1 flex items-center gap-2">
                    <p className="text-xs text-black">결재 완료 후 직위</p>
                    <Select value={bGrade} onValueChange={setBGrade}>
                      <SelectTrigger className="w-64 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7-grade">7등급 - ① 유효지지 않은 등급</SelectItem>
                        <SelectItem value="other">기타</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-black">이상 기록 열람</p>
                  </div>
                </div>

                {/* C등급 */}
                <div className="flex items-center border-b border-gray-100 pb-3">
                  <div className="w-24 text-sm text-gray-700">C등급</div>
                  <div className="flex-1">
                    <p className="text-xs text-black">모든 완결문의 문서 열람</p>
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-xs text-black">* 등급과 C등급은 설정할 수 없습니다.</p>
              </div>
            </div>

            {/* 지연 문서 표시 */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm">지연 문서 표시</h2>
                <HelpCircle className="h-4 w-4 text-gray-400" />
              </div>

              <RadioGroup value={autoDeleteDays} onValueChange={setAutoDeleteDays}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="3-days" id="3-days" />
                    <Label htmlFor="3-days" className="text-sm text-gray-700 cursor-pointer">
                      3일 후
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="7-days" id="7-days" />
                    <Label htmlFor="7-days" className="text-sm text-gray-700 cursor-pointer">
                      7일 후
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="15-days" id="15-days" />
                    <Label htmlFor="15-days" className="text-sm text-gray-700 cursor-pointer">
                      15일 후
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="never" id="never" />
                    <Label htmlFor="never" className="text-sm text-gray-700 cursor-pointer">
                      표시 안 함
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* 회사 코드 설정 */}
            <div className="mb-8">
              <h2 className="text-sm mb-4">회사 코드 설정</h2>
              <p className="text-xs text-black mb-3">
                문서 번호에 사용할 회사 코드를 정하세요. 한글 수를 넣기만 즐입니다.
              </p>
              <Input
                value={companyCode}
                onChange={(e) => setCompanyCode(e.target.value)}
                className="w-40 h-9"
              />
            </div>

            {/* 문서 번호 설정 */}
            <div className="mb-8 pb-8 border-t border-gray-100 pt-8">
              <h1 className="text-lg mb-6">문서 번호 설정</h1>

              <div className="flex gap-12">
                {/* 1. 회사 코드 */}
                <div>
                  <h3 className="text-sm mb-3">1. 회사 코드</h3>
                  <RadioGroup value={useCompanyCode} onValueChange={setUseCompanyCode}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="use" id="company-use" />
                        <Label htmlFor="company-use" className="text-sm text-gray-700 cursor-pointer">
                          사용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-use" id="company-not-use" />
                        <Label htmlFor="company-not-use" className="text-sm text-gray-700 cursor-pointer">
                          사용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 2. 약칭 및 소속 */}
                <div>
                  <h3 className="text-sm mb-3">2. 약칭 및 소속</h3>
                  <RadioGroup value={serialNumberType} onValueChange={setSerialNumberType}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="same-drafter" id="same-drafter" />
                        <Label htmlFor="same-drafter" className="text-sm text-gray-700 cursor-pointer">
                          등록자 소속명
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="grade" id="grade" />
                        <Label htmlFor="grade" className="text-sm text-gray-700 cursor-pointer">
                          약칭
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="use-folder" id="use-folder" />
                        <Label htmlFor="use-folder" className="text-sm text-gray-700 cursor-pointer">
                          둘 다 사용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-use-folder" id="not-use-folder" />
                        <Label htmlFor="not-use-folder" className="text-sm text-gray-700 cursor-pointer">
                          둘 다 사용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 3. 문서 등록 시점 */}
                <div>
                  <h3 className="text-sm mb-3">3. 문서 등록 시점</h3>
                  <RadioGroup value={docRegisterTime} onValueChange={setDocRegisterTime}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-month-8digit" id="year-month-8" />
                        <Label htmlFor="year-month-8" className="text-sm text-gray-700 cursor-pointer">
                          연, 월, 일 8자(YYYYMMDD)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-month-6digit" id="year-month-6" />
                        <Label htmlFor="year-month-6" className="text-sm text-gray-700 cursor-pointer">
                          연, 월, 일 6자(YYMMDD)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-month-no-day" id="year-month-no-day" />
                        <Label htmlFor="year-month-no-day" className="text-sm text-gray-700 cursor-pointer">
                          연, 월 6자(YYYYMM)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-month-4digit" id="year-month-4" />
                        <Label htmlFor="year-month-4" className="text-sm text-gray-700 cursor-pointer">
                          연, 월 4자(YYMM)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-4digit" id="year-4" />
                        <Label htmlFor="year-4" className="text-sm text-gray-700 cursor-pointer">
                          연 4자(YYYY)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="year-2digit" id="year-2" />
                        <Label htmlFor="year-2" className="text-sm text-gray-700 cursor-pointer">
                          연 2자(YY)
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 4. 일련 번호 */}
                <div>
                  <h3 className="text-sm mb-3">4. 일련 번호</h3>
                  <RadioGroup value={outputNumberFormat} onValueChange={setOutputNumberFormat}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="2digit" id="2digit" />
                        <Label htmlFor="2digit" className="text-sm text-gray-700 cursor-pointer">
                          2자리(ex. 01)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="3digit" id="3digit" />
                        <Label htmlFor="3digit" className="text-sm text-gray-700 cursor-pointer">
                          3자리(ex. 001)
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="4digit" id="4digit" />
                        <Label htmlFor="4digit" className="text-sm text-gray-700 cursor-pointer">
                          4자리(ex. 0001)
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs text-black space-y-2">
                  ※ 4.일련 번호는 3.문서 등록 시점을 기준으로 매겨지므로 문서 등록 시점에 맞는 일련 번호 자리 수를 선택하세요.
                </p>
              </div>

              {/* 결과 보기 */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h2 className="text-sm mb-4">결과 보기</h2>
                <Input
                  value="HY-지결-20251106-0001"
                  readOnly
                  className="w-64 h-9 bg-gray-50"
                />
              </div>
            </div>

            {/* SMS 발번 설정 */}
            <div className="mb-8 pb-8 border-t border-gray-100 pt-8">
              <h1 className="text-lg mb-6">SMS 알림 설정</h1>

              <div className="space-y-2 mb-6">
                <p className="text-xs text-black">
                  · 문자의 잔여 건수가 없으면 알림은 발송되지 않습니다.
                </p>
                <p className="text-xs text-black">
                  · 발신번호는 하이허브 대표번호 0000-0000으로 발송됩니다.

                </p>
                <p className="text-xs text-black">
                  · 발송된 문자는 문자 &gt; 환경 설정의 문자 차감 순서에 따라 차감됩니다.
                </p>
                <p className="text-xs text-black">
                  · 기본 문구가 90bytes를 넘어가면 전송 방법 설정에 따라 분할 발송(SMS) 또는 장문 발송(LMS)이 될 수 있습니다.
                </p>
              </div>

              <div className="border border-gray-100 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-sm text-gray-700">알람 기능</div>
                    <RadioGroup value={smsEnabled} onValueChange={setSmsEnabled}>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="use" id="sms-use" />
                          <Label htmlFor="sms-use" className="text-sm text-gray-700 cursor-pointer">
                            사용
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="not-use" id="sms-not-use" />
                          <Label htmlFor="sms-not-use" className="text-sm text-gray-700 cursor-pointer">
                            사용 안 함
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-20 text-sm text-gray-700">전송 방법</div>
                    <RadioGroup value={smsMethod} onValueChange={setSmsMethod}>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="split" id="sms-split" />
                          <Label htmlFor="sms-split" className="text-sm text-gray-700 cursor-pointer">
                            90bytes가 넘을 때 분할 발송
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="limit" id="sms-limit" />
                          <Label htmlFor="sms-limit" className="text-sm text-gray-700 cursor-pointer">
                            90bytes가 넘을 때 경우 발송 / 3건 차감
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            </div>

            {/* 추가 설정들 */}
            <div className="mb-8 pb-8 border-t border-gray-100 pt-8">
              <div className="space-y-6">
                {/* 보존 연한 만료 후 삭제 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    보존 연한 만료 후 삭제 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={allowExpiredExtension} onValueChange={setAllowExpiredExtension}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="expired-allow" />
                        <Label htmlFor="expired-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="expired-not-allow" />
                        <Label htmlFor="expired-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 결재 방식 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700">결재 방식 설정</div>
                  <div className="text-sm text-gray-700">
                    같은 결재선 내에서 선결재
                  </div>
                  <RadioGroup value={allowPreApproval} onValueChange={setAllowPreApproval}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="pre-approval-allow" />
                        <Label htmlFor="pre-approval-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="pre-approval-not-allow" />
                        <Label htmlFor="pre-approval-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 합의 또는 처리 먼저 결재 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    합의 또는 처리 먼저 결재
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={allowAgreementComplete} onValueChange={setAllowAgreementComplete}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="agreement-allow" />
                        <Label htmlFor="agreement-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="agreement-not-allow" />
                        <Label htmlFor="agreement-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 전결 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    전결
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={allowDelegation} onValueChange={setAllowDelegation}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="delegation-allow" />
                        <Label htmlFor="delegation-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="delegation-not-allow" />
                        <Label htmlFor="delegation-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 대결 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    대결
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={substituteApproval} onValueChange={setSubstituteApproval}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow-position" id="substitute-position" />
                        <Label htmlFor="substitute-position" className="text-sm text-gray-700 cursor-pointer">
                          전체 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="only-approver" id="substitute-approver" />
                        <Label htmlFor="substitute-approver" className="text-sm text-gray-700 cursor-pointer">
                          직전 결재자에게만 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="use" id="substitute-use" />
                        <Label htmlFor="substitute-use" className="text-sm text-gray-700 cursor-pointer">
                          사용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 후결 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    후결
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={deferredApproval} onValueChange={setDeferredApproval}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow-position" id="deferred-position" />
                        <Label htmlFor="deferred-position" className="text-sm text-gray-700 cursor-pointer">
                          전체 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="only-approver" id="deferred-approver" />
                        <Label htmlFor="deferred-approver" className="text-sm text-gray-700 cursor-pointer">
                          직전 결재자에게만 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="use" id="deferred-use" />
                        <Label htmlFor="deferred-use" className="text-sm text-gray-700 cursor-pointer">
                          사용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 후열 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    후열
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={additionalApproval} onValueChange={setAdditionalApproval}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="additional-allow" />
                        <Label htmlFor="additional-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="additional-not-allow" />
                        <Label htmlFor="additional-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 합의 반려 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    합의 반려
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={allowAgreementReject} onValueChange={setAllowAgreementReject}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="reject-allow" />
                        <Label htmlFor="reject-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="reject-not-allow" />
                        <Label htmlFor="reject-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 결재 위임 기능 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    결재 위임 기능 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={allowApprovalDelegate} onValueChange={setAllowApprovalDelegate}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="delegate-allow" />
                        <Label htmlFor="delegate-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="delegate-not-allow" />
                        <Label htmlFor="delegate-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 참조 열람 시기 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    참조 열람 시기 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={viewCompletedTiming} onValueChange={setViewCompletedTiming}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="on-start" id="timing-start" />
                        <Label htmlFor="timing-start" className="text-sm text-gray-700 cursor-pointer">
                          결재 시작
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="on-complete" id="timing-complete" />
                        <Label htmlFor="timing-complete" className="text-sm text-gray-700 cursor-pointer">
                          결재 완료
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 내용 수정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    내용 수정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={contentEdit} onValueChange={setContentEdit}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="drafter-approver" id="edit-both" />
                        <Label htmlFor="edit-both" className="text-sm text-gray-700 cursor-pointer">
                          기안자 및 결재자 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="drafter-only" id="edit-drafter" />
                        <Label htmlFor="edit-drafter" className="text-sm text-gray-700 cursor-pointer">
                          기안자만 허용
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="edit-not-allow" />
                        <Label htmlFor="edit-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 결재 파일 추가 및 삭제 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    결재 파일 추가 및 삭제 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={fileAddDelete} onValueChange={setFileAddDelete}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="file-allow" />
                        <Label htmlFor="file-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="file-not-allow" />
                        <Label htmlFor="file-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 열람 부서 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    열람 부서
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={viewDepartment} onValueChange={setViewDepartment}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="dept-allow" />
                        <Label htmlFor="dept-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="dept-not-allow" />
                        <Label htmlFor="dept-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 기안 취소 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    기안 취소 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={draftCancel} onValueChange={setDraftCancel}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="reject" id="cancel-reject" />
                        <Label htmlFor="cancel-reject" className="text-sm text-gray-700 cursor-pointer">
                          반려 처리
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="document-delete" id="cancel-delete" />
                        <Label htmlFor="cancel-delete" className="text-sm text-gray-700 cursor-pointer">
                          문서 삭제
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 결재 의견 삭제 설정 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    결재 의견 삭제 설정
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <RadioGroup value={approvalOpinion} onValueChange={setApprovalOpinion}>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="allow" id="opinion-allow" />
                        <Label htmlFor="opinion-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용함
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="not-allow" id="opinion-not-allow" />
                        <Label htmlFor="opinion-not-allow" className="text-sm text-gray-700 cursor-pointer">
                          허용 안 함
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 결재선 변경 권한 */}
                <div className="flex items-center gap-4">
                  <div className="w-50 text-sm text-gray-700 flex items-center gap-1">
                    결재선 변경 권한
                    <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-700 w-16">합의</div>
                      <RadioGroup value={agreementLineChange} onValueChange={setAgreementLineChange}>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="no-change" id="agreement-no" />
                            <Label htmlFor="agreement-no" className="text-sm text-gray-700 cursor-pointer">
                              제한없이 변경 가능
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="agreement-writer" id="agreement-writer" />
                            <Label htmlFor="agreement-writer" className="text-sm text-gray-700 cursor-pointer">
                              참조만 변경 가능
                            </Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-700 w-16">재무합의</div>
                      <RadioGroup value={routingChange} onValueChange={setRoutingChange}>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="no-change" id="routing-no" />
                            <Label htmlFor="routing-no" className="text-sm text-gray-700 cursor-pointer">
                              제한없이 변경 가능
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="routing-writer" id="routing-writer" />
                            <Label htmlFor="routing-writer" className="text-sm text-gray-700 cursor-pointer">
                              재무합의, 참조만 변경 가능
                            </Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-700 w-16">처리</div>
                      <RadioGroup value={processChange} onValueChange={setProcessChange}>
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="no-change" id="process-no" />
                            <Label htmlFor="process-no" className="text-sm text-gray-700 cursor-pointer">
                              제한없이 변경 가능
                            </Label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="process-writer" id="process-writer" />
                            <Label htmlFor="process-writer" className="text-sm text-gray-700 cursor-pointer">
                              처리, 참조만 변경 가능
                            </Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              </div>

              {/* 저장 버튼 */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <Button className="bg-[#2A4B9B] hover:bg-[#1e3a7a] text-white px-8">
                  저장
                </Button>
              </div>
            </div>
          </div>
        ) : activeMenu === "settings" ? (
          <ApprovalSettings />
        ) : activeMenu === "form-management" ? (
          <FormManagement />
        ) : activeMenu === "long-term-admin" ? (
          <ApprovalAdmin />
        ) : (
          <>
            {/* 상단 필터 영역 */}
            <div className="border-b border-gray-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="show-archived"
                  checked={showArchived}
                  onCheckedChange={(checked) => setShowArchived(checked as boolean)}
                />
                <label
                  htmlFor="show-archived"
                  className="text-sm text-gray-700 cursor-pointer select-none"
                >
                  보기 보존 문서
                </label>
              </div>
            </div>

            {/* 테이블 영역 */}
            <div className="flex-1 overflow-auto">
          <div className="px-6 py-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 text-sm text-gray-700 w-12">
                    <Checkbox />
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    문서 번호
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    제목
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    기안자
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    기안일
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    문서일
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    문서 종류
                  </th>
                  <th className="text-left py-3 px-2 text-sm text-gray-700">
                    구분
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeMenu === "final-approval" && documents.length > 0 ? (
                  documents.map((doc) => (
                    <tr
                      key={doc.id}
                      className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="py-3 px-2">
                        <Checkbox />
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.number}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.title}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.author}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.draftDate}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.docDate}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.docType}
                      </td>
                      <td className="py-3 px-2 text-sm text-gray-700">
                        {doc.status}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-20 text-center">
                      <p className="text-xs text-black">문서가 존재하지 않습니다.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 페이지네이션 영역 */}
          {activeMenu === "final-approval" && documents.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-4">
              <div className="flex items-center justify-between">
                {/* 왼쪽: 문서 수 */}
                <div className="text-sm text-gray-700">
                  문서 수: {totalDocuments}
                </div>

                {/* 가운데: 페이지 번호 */}
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    1
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    2
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    3
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    4
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    5
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    6
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    7
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    8
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    9
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-700 hover:bg-gray-100"
                  >
                    10
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-gray-700 hover:bg-gray-100"
                  >
                    다음
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-gray-700 hover:bg-gray-100"
                  >
                    마지막
                  </Button>
                </div>

                {/* 오른쪽: 페이지 선택 */}
                <div className="flex items-center gap-2">
                  <select className="h-8 px-2 border border-gray-200 rounded text-sm">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <span className="text-sm text-gray-700">/ {totalPages}</span>
                </div>
              </div>
            </div>
          )}
        </div>
          </>
        )}
      </main>
    </div>
  );
}
