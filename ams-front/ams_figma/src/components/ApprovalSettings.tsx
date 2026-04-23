import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ApprovalSettings() {
  const [fontFamily, setFontFamily] = useState("gulim");
  const [fontSize, setFontSize] = useState("13px");
  const [lineHeight, setLineHeight] = useState("1.6");
  const [readTime, setReadTime] = useState("1sec");
  const [signatureTab, setSignatureTab] = useState("signature");
  const [confirmMethod, setConfirmMethod] = useState("box");

  return (
    <div className="flex-1 overflow-auto px-6 py-6">
      <h1 className="text-lg mb-8">설정</h1>

      {/* 쓰기 설정 */}
      <div className="mb-8">
        <h2 className="text-sm mb-4">쓰기 설정</h2>
        <div className="flex items-center gap-4">
          <Select value={fontFamily} onValueChange={setFontFamily}>
            <SelectTrigger className="w-32 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gulim">굴림 크드</SelectItem>
              <SelectItem value="dotum">돋움</SelectItem>
              <SelectItem value="malgun">맑은 고딕</SelectItem>
            </SelectContent>
          </Select>

          <Select value={fontSize} onValueChange={setFontSize}>
            <SelectTrigger className="w-24 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="11px">11px</SelectItem>
              <SelectItem value="12px">12px</SelectItem>
              <SelectItem value="13px">13px</SelectItem>
              <SelectItem value="14px">14px</SelectItem>
            </SelectContent>
          </Select>

          <Select value={lineHeight} onValueChange={setLineHeight}>
            <SelectTrigger className="w-24 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1.4">1.4</SelectItem>
              <SelectItem value="1.6">1.6</SelectItem>
              <SelectItem value="1.8">1.8</SelectItem>
              <SelectItem value="2.0">2.0</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 읽기 설정 */}
      <div className="mb-8">
        <h2 className="text-sm mb-4">읽기 설정</h2>
        <RadioGroup value={readTime} onValueChange={setReadTime}>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="1sec" id="1sec" />
              <Label htmlFor="1sec" className="text-sm text-gray-700 cursor-pointer">
                1초기
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="3sec" id="3sec" />
              <Label htmlFor="3sec" className="text-sm text-gray-700 cursor-pointer">
                3초기
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="5sec" id="5sec" />
              <Label htmlFor="5sec" className="text-sm text-gray-700 cursor-pointer">
                5초기
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="10sec" id="10sec" />
              <Label htmlFor="10sec" className="text-sm text-gray-700 cursor-pointer">
                10초기
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* 서명 설정 */}
      <div className="mb-8">
        <h2 className="text-sm mb-4">서명 설정</h2>
        
        {/* 탭 */}
        <div className="flex items-center gap-6 mb-6 border-b border-gray-100">
          <button
            onClick={() => setSignatureTab("signature")}
            className={`pb-3 px-1 text-sm ${
              signatureTab === "signature"
                ? "border-b-2"
                : "text-gray-500"
            }`}
            style={
              signatureTab === "signature"
                ? { borderColor: "#2A4B9B", color: "#2A4B9B" }
                : {}
            }
          >
            서명 설정
          </button>
          <button
            onClick={() => setSignatureTab("default")}
            className={`pb-3 px-1 text-sm ${
              signatureTab === "default"
                ? "border-b-2"
                : "text-gray-500"
            }`}
            style={
              signatureTab === "default"
                ? { borderColor: "#2A4B9B", color: "#2A4B9B" }
                : {}
            }
          >
            기본으로 설정
          </button>
        </div>

        {/* 파일 업로드 영역 */}
        <div className="flex items-start gap-4">
          <div className="w-24 h-24 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div
                className="w-12 h-12 mx-auto mb-1 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: "#2A4B9B", color: "#2A4B9B" }}
              >
                <Pencil className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Input type="file" className="hidden" id="signature-upload" />
              <Button
                variant="outline"
                className="h-9"
                onClick={() =>
                  document.getElementById("signature-upload")?.click()
                }
              >
                파일 선택
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              파일 선택: 46*46 / gif, jpg, jpeg, png 가능
            </p>
            <p className="text-xs text-gray-500">설정</p>
          </div>
        </div>
      </div>

      {/* 알림 상세 설정 */}
      <div className="mb-8">
        <div className="mb-2">
          <h2 className="text-sm mb-1">알림 상세 설정</h2>
          <p className="text-xs text-black">알림 수신 방법 선택(수신/SMS/앱알림/팝업 메서드/SNS웹 장비등)</p>
        </div>
        
        <div className="border border-gray-100">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th colSpan={2} className="text-left py-3 px-4 text-sm text-gray-700">구분</th>
                <th className="text-left py-3 px-4 text-sm text-gray-700">알림 조건</th>
                <th className="text-center py-3 px-4 text-sm text-gray-700 w-20">SMS</th>
                <th className="text-center py-3 px-4 text-sm text-gray-700 w-20">팝업</th>
                <th className="text-center py-3 px-4 text-sm text-gray-700 w-28">알림/사항</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700" rowSpan={3}>결재</td>
                <td className="py-3 px-4 text-sm text-gray-700">예정</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">예정 문서에만 문서가 등록되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">대기</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">대기 문서에만 문서가 등록되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">완료</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">완료가 결재 완료되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700" rowSpan={2}>참조</td>
                <td className="py-3 px-4 text-sm text-gray-700">결재 시작</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">참조자로 포함된 문서가 등록되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">결재 완료</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">참조자로 포함된 문서의 모든 결재가 완료되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">수신</td>
                <td className="py-3 px-4 text-sm text-gray-700"></td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">문서가 수신되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">회람</td>
                <td className="py-3 px-4 text-sm text-gray-700"></td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">문서가 회람되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700" rowSpan={3}>기안</td>
                <td className="py-3 px-4 text-sm text-gray-700">반려</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">기안한 문서 중에서 결재자 또는 협의자가 반려했을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox checked />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox checked />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">협의 요청</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">기안한 문서 중에서 결재자 또는 협의 요청했을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-700">완료</td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">기안한 문서의 모든 결재 및 협의가 완료되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-sm text-gray-700">문서 변경</td>
                <td className="py-3 px-4 text-sm text-gray-700"></td>
                <td className="py-3 px-4 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p className="text-xs text-black">문서가 변경되었을 때</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
                <td className="py-3 px-4 text-center">
                  <Checkbox />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-xs text-black">
            · 문자 전송 방법은 관리자 설정에 따라 90bytes가 넘을 때 분할 발송(SMS) 또는 장문 발송(LMS)이 될 수 있습니다.
          </p>
          <p className="text-xs text-black">
            · 메일 알림을 수신하시려면 하이웍스 메일 계정을 사용하거나 인사정보 설정에 개인 이메일 정보를 입력해 주세요.
          </p>
          <p className="text-xs text-black">
            · 메신저가 설치 되어 있지 않은 경우 먼저 다운로드 받으시기 바랍니다.
          </p>
        </div>
      </div>

      {/* 참조/회람/수신 확인 방식 */}
      <div className="mb-8">
        <h2 className="text-sm mb-4">참조/회람/수신 확인 방식</h2>
        <RadioGroup value={confirmMethod} onValueChange={setConfirmMethod}>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="box" id="box" />
              <Label htmlFor="box" className="text-sm text-gray-700 cursor-pointer">
                박스
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="calendar" id="calendar" />
              <Label htmlFor="calendar" className="text-sm text-gray-700 cursor-pointer">
                달력
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* 저장 버튼 */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <Button className="bg-[#2A4B9B] hover:bg-[#1e3a7a] text-white px-8">
          저장
        </Button>
      </div>

      {/* 자주 쓰는 결재선 */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm">자주 쓰는 결재선</h2>
          <div className="flex gap-2">
            <Button variant="outline" className="border-gray-200 text-sm h-8 px-4">
              결재선 등록
            </Button>
            <Button variant="outline" className="border-gray-200 text-sm h-8 px-4">
              관리
            </Button>
          </div>
        </div>
        
        <table className="w-full border-t border-gray-100">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-4 py-3 text-sm text-gray-700">결재선 이름</th>
              <th className="text-right px-4 py-3 text-sm text-gray-700 w-32">관리</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2} className="text-center py-20 text-sm text-gray-500">
                등록된 결재선이 없습니다.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
