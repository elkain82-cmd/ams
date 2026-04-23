import { useState } from "react";
import { Star, ChevronLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Checkbox } from "../../components/ui/checkbox";

export function WorkTypesPage() {
  const [view, setView] = useState<"list" | "add">("list");
  const [workTypeCategory, setWorkTypeCategory] = useState("weekly");
  const [overtimeType, setOvertimeType] = useState("no-approval");
  const [personalPlanRequired, setPersonalPlanRequired] = useState("not-required");

  const workTypes = [
    { name: "정규직", category: "주간/반복형", code: "G", active: true },
    { name: "연구직", category: "선택근무제시간", code: "N", active: true },
    { name: "임원·고문", category: "근무시간의 대상 제외", code: "C", active: true },
    { name: "교대근무", category: "근무시간의 대상 제외", code: "P", active: true },
  ];

  if (view === "list") {
    return (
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
            onClick={() => setView("add")}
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
        <div className="border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">근로형태</th>
                  <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">구분</th>
                  <th className="px-3 py-2 text-center text-gray-700 border-b border-r border-gray-200">코드</th>
                  <th className="px-3 py-2 text-center text-gray-700 border-b border-gray-200">사용여부</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {workTypes.map((workType, index) => (
                  <tr key={index} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                    <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{workType.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{workType.category}</td>
                    <td className="px-3 py-2 text-gray-900 text-center border-r border-gray-200">{workType.code}</td>
                    <td className="px-3 py-2 text-gray-900 text-center">사용</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Add View
  return (
    <div className="p-6">
      {/* Header with Back Button */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="outline" 
            onClick={() => setView("list")}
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
            onClick={() => setView("list")}
            className="h-9 px-6 text-sm"
          >
            취소
          </Button>
          <Button 
            onClick={() => setView("list")}
            className="h-9 px-6 text-sm"
            style={{ backgroundColor: "#6366F1" }}
          >
            저장
          </Button>
        </div>
      </div>
    </div>
  );
}
