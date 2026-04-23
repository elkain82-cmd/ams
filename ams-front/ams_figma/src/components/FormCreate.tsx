import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ChevronLeft } from "lucide-react";

interface FormCreateProps {
  onBack: () => void;
}

export function FormCreate({ onBack }: FormCreateProps) {
  const [formIdType, setFormIdType] = useState("auto");
  const [dbUsage, setDbUsage] = useState("use");
  const [includeSequence, setIncludeSequence] = useState(false);
  const [includeApproval, setIncludeApproval] = useState(false);

  return (
    <div className="flex-1 overflow-auto px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg">양식생성</h1>
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="h-4 w-4" />
          목록
        </button>
      </div>

      <div className="space-y-6">
        {/* 양식 ID */}
        <div className="flex items-start gap-4">
          <label className="text-sm text-gray-700 w-24 pt-2">양식 ID</label>
          <RadioGroup value={formIdType} onValueChange={setFormIdType} className="flex gap-6">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="auto" id="auto" />
              <Label htmlFor="auto" className="text-sm">자동생성</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="manual" id="manual" />
              <Label htmlFor="manual" className="text-sm">직접입력</Label>
            </div>
          </RadioGroup>
        </div>

        {/* 기본 설정 */}
        <div className="border-t border-gray-100">
          <h2 className="text-sm px-4 py-3">기본 설정</h2>
          <div className="px-4 py-4">

          {/* Grid Layout - 2 columns */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-4">
            {/* Left Column */}
            <div className="space-y-4">
              {/* 기안 위치 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">기안 위치</label>
                <div className="flex items-center gap-2">
                  <Checkbox id="external-draft" />
                  <Label htmlFor="external-draft" className="text-sm">외부에서 기안</Label>
                  <span className="text-sm text-gray-400">(?)</span>
                </div>
              </div>

              {/* 양식명 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">양식명</label>
                <Input
                  type="text"
                  className="flex-1 h-9 border-gray-200"
                  placeholder=""
                />
              </div>

              {/* 설명 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">설명</label>
                <Input
                  type="text"
                  className="flex-1 h-9 border-gray-200"
                  placeholder=""
                />
              </div>

              {/* 보존 연한 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">보존 연한</label>
                <div className="flex-1 space-y-2">
                  <Select defaultValue="5년">
                    <SelectTrigger className="w-full h-9 border-gray-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1년">1년</SelectItem>
                      <SelectItem value="3년">3년</SelectItem>
                      <SelectItem value="5년">5년</SelectItem>
                      <SelectItem value="10년">10년</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Checkbox id="retention-lock" />
                    <Label htmlFor="retention-lock" className="text-sm">변경 금지</Label>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* 결재 분류 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">결재 분류</label>
                <Select defaultValue="공통">
                  <SelectTrigger className="flex-1 h-9 border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="공통">공통</SelectItem>
                    <SelectItem value="인사">인사</SelectItem>
                    <SelectItem value="회계">회계</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* 약칭 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">약칭</label>
                <div className="flex-1 flex items-center gap-2">
                  <Input
                    type="text"
                    className="flex-1 h-9 border-gray-200"
                    placeholder=""
                  />
                  <span className="text-sm text-gray-400">(?)</span>
                </div>
              </div>

              {/* 양식 규정 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">양식 규정</label>
                <div className="flex-1 flex items-center gap-2">
                  <button className="text-sm text-gray-500 hover:underline">미등록</button>
                  <button className="text-sm text-[#1FC5A8] hover:underline">등록</button>
                </div>
              </div>

              {/* 보안 등급 */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 w-24 pt-2 bg-gray-50 px-3 py-2">보안 등급</label>
                <div className="flex-1 space-y-2">
                  <Select defaultValue="8등급">
                    <SelectTrigger className="w-full h-9 border-gray-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1등급">1등급</SelectItem>
                      <SelectItem value="2등급">2등급</SelectItem>
                      <SelectItem value="3등급">3등급</SelectItem>
                      <SelectItem value="8등급">8등급</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Checkbox id="security-lock" />
                    <Label htmlFor="security-lock" className="text-sm">변경 금지</Label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* 결재 양식 */}
        <div className="border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3">
            <h2 className="text-sm">결재 양식</h2>
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-3 border-gray-300 text-xs"
            >
              설정
            </Button>
          </div>
        </div>

        {/* 제목 */}
        <div className="border-t border-gray-100">
          <h2 className="text-sm px-4 py-3">제목</h2>
          <div className="px-4 py-4">
            <Input
              type="text"
              className="w-full h-9 border-gray-200"
              placeholder=""
            />
          </div>
        </div>

        {/* 내용설정 */}
        <div className="border-t border-gray-100">
          <h2 className="text-sm px-4 py-3">내용설정</h2>
          <div className="px-4 py-4">

          {/* DB 유닛 */}
          <div className="flex items-center gap-4 mb-4">
            <label className="text-sm text-gray-700 w-24">DB 유닛</label>
            <RadioGroup value={dbUsage} onValueChange={setDbUsage} className="flex gap-6">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="use" id="use" />
                <Label htmlFor="use" className="text-sm">사용</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="notuse" id="notuse" />
                <Label htmlFor="notuse" className="text-sm">미사용</Label>
              </div>
            </RadioGroup>
            <span className="text-sm text-gray-400">(?)</span>
          </div>

          {/* 모듈 사용 */}
          <div className="flex items-start gap-4 mb-4">
            <label className="text-sm text-gray-700 w-24 pt-2">모듈 사용</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">(?)</span>
              <Select defaultValue="default">
                <SelectTrigger className="w-64 h-9 border-gray-200">
                  <SelectValue placeholder="사용 안 함" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">사용 안 함</SelectItem>
                  <SelectItem value="use">사용</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Editor Area */}
          <div className="border border-gray-200 rounded">
            {/* Toolbar */}
            <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200 bg-gray-50">
              <Select defaultValue="default">
                <SelectTrigger className="w-32 h-7 border-gray-200 bg-white text-xs">
                  <SelectValue placeholder="맑은 고딕" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">맑은 고딕</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="13px">
                <SelectTrigger className="w-20 h-7 border-gray-200 bg-white text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="13px">13px</SelectItem>
                  <SelectItem value="14px">14px</SelectItem>
                  <SelectItem value="16px">16px</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-gray-200">
                  B
                </Button>
                <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-gray-200">
                  I
                </Button>
                <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-gray-200">
                  U
                </Button>
                <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-gray-200">
                  S
                </Button>
                <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-gray-200">
                  T
                </Button>
              </div>
            </div>
            {/* Editor Content */}
            <div className="min-h-[400px] p-4 bg-white">
              <p className="text-gray-400 italic">MS OFFICE나 한글 파일을 복사하여 에디터에 붙여 넣기를 하면 원본 파일 서식과 100% 일치하지 않을 수 있습니다.</p>
              <p className="text-gray-400 text-xs mt-2">
                그럴 때는 사용자가 에디터의 소스 보기를 통해 수정을 해주시거나 에디터에서 직접 작성해 주셔야 합니다.
              </p>
            </div>
          </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-2 pt-6 pb-12">
          <Button
            variant="outline"
            className="px-6 border-gray-300"
            onClick={onBack}
          >
            취소
          </Button>
          <Button
            className="px-6 bg-[#2A4B9B] hover:bg-[#1e3570] text-white"
          >
            저장
          </Button>
        </div>
      </div>
    </div>
  );
}
