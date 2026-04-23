import { useState } from "react";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface AddContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddContactDialog({ open, onOpenChange }: AddContactDialogProps) {
  const [activeTab, setActiveTab] = useState("personal");
  const [name, setName] = useState("");
  const [emails, setEmails] = useState([""]);
  const [phones, setPhones] = useState([{ type: "휴대폰", number: "" }]);
  const [selectedTag, setSelectedTag] = useState("");

  const addEmail = () => {
    setEmails([...emails, ""]);
  };

  const updateEmail = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  };

  const addPhone = () => {
    setPhones([...phones, { type: "휴대폰", number: "" }]);
  };

  const updatePhoneType = (index: number, type: string) => {
    const newPhones = [...phones];
    newPhones[index].type = type;
    setPhones(newPhones);
  };

  const updatePhoneNumber = (index: number, number: string) => {
    const newPhones = [...phones];
    newPhones[index].number = number;
    setPhones(newPhones);
  };

  const handleSave = () => {
    // Handle save logic here
    console.log({ name, emails, phones, selectedTag });
    onOpenChange(false);
  };

  const handleSaveAndContinue = () => {
    // Handle save and continue logic here
    console.log({ name, emails, phones, selectedTag });
    // Reset form
    setName("");
    setEmails([""]);
    setPhones([{ type: "휴대폰", number: "" }]);
    setSelectedTag("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg text-gray-900">주소 추가</DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            주소록에 새 연락처를 추가합니다.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-2 bg-transparent border-b border-gray-100 rounded-none h-auto p-0">
            <TabsTrigger
              value="personal"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              개인 주소록
            </TabsTrigger>
            <TabsTrigger
              value="shared"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              공유 주소록
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="mt-6 space-y-4">
            {/* Name Field */}
            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label htmlFor="name" className="pt-2 text-xs text-gray-900">
                이름 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="이름을 입력하세요"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-xs"
              />
            </div>

            {/* Email Fields */}
            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">이메일</Label>
              <div className="space-y-2">
                {emails.map((email, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="이메일을 입력하세요"
                      value={email}
                      onChange={(e) => updateEmail(index, e.target.value)}
                      className="text-xs flex-1"
                    />
                    {index === emails.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 flex-shrink-0"
                        onClick={addEmail}
                      >
                        <Plus className="h-4 w-4 text-[#2A4B9B]" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Phone Fields */}
            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">전화</Label>
              <div className="space-y-2">
                {phones.map((phone, index) => (
                  <div key={index} className="flex gap-2">
                    <Select
                      value={phone.type}
                      onValueChange={(value) => updatePhoneType(index, value)}
                    >
                      <SelectTrigger className="w-32 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="휴대폰" className="text-xs">
                          휴대폰
                        </SelectItem>
                        <SelectItem value="회사" className="text-xs">
                          회사
                        </SelectItem>
                        <SelectItem value="집" className="text-xs">
                          집
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder=""
                      value={phone.number}
                      onChange={(e) => updatePhoneNumber(index, e.target.value)}
                      className="text-xs flex-1"
                    />
                    {index === phones.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 flex-shrink-0"
                        onClick={addPhone}
                      >
                        <Plus className="h-4 w-4 text-[#2A4B9B]" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Tags Field */}
            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">태그</Label>
              <div className="flex gap-2 items-center">
                <Select value={selectedTag} onValueChange={setSelectedTag}>
                  <SelectTrigger className="flex-1 text-xs">
                    <SelectValue placeholder="선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="서울" className="text-xs">
                      서울
                    </SelectItem>
                    <SelectItem value="코리아라인" className="text-xs">
                      코리아라인
                    </SelectItem>
                    <SelectItem value="그룹메이" className="text-xs">
                      그룹메이
                    </SelectItem>
                  </SelectContent>
                </Select>
                <button
                  type="button"
                  className="text-xs whitespace-nowrap"
                  style={{ color: "#2A4B9B" }}
                >
                  새 태그 만들기
                </button>
              </div>
            </div>

            {/* Add Input Field Link */}
            <div className="pt-2">
              <button
                type="button"
                className="text-xs flex items-center gap-1"
                style={{ color: "#2A4B9B" }}
              >
                <Plus className="w-3 h-3" />
                입력항목 추가
              </button>
            </div>
          </TabsContent>

          <TabsContent value="shared" className="mt-6 space-y-4">
            {/* Same form for shared contacts */}
            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label htmlFor="shared-name" className="pt-2 text-xs text-gray-900">
                이름 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="shared-name"
                placeholder="이름을 입력하세요"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">이메일</Label>
              <div className="space-y-2">
                {emails.map((email, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="이메일을 입력하세요"
                      value={email}
                      onChange={(e) => updateEmail(index, e.target.value)}
                      className="text-xs flex-1"
                    />
                    {index === emails.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 flex-shrink-0"
                        onClick={addEmail}
                      >
                        <Plus className="h-4 w-4 text-[#2A4B9B]" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">전화</Label>
              <div className="space-y-2">
                {phones.map((phone, index) => (
                  <div key={index} className="flex gap-2">
                    <Select
                      value={phone.type}
                      onValueChange={(value) => updatePhoneType(index, value)}
                    >
                      <SelectTrigger className="w-32 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="휴대폰" className="text-xs">
                          휴대폰
                        </SelectItem>
                        <SelectItem value="회사" className="text-xs">
                          회사
                        </SelectItem>
                        <SelectItem value="집" className="text-xs">
                          집
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder=""
                      value={phone.number}
                      onChange={(e) => updatePhoneNumber(index, e.target.value)}
                      className="text-xs flex-1"
                    />
                    {index === phones.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 flex-shrink-0"
                        onClick={addPhone}
                      >
                        <Plus className="h-4 w-4 text-[#2A4B9B]" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-4 items-start">
              <Label className="pt-2 text-xs text-gray-900">태그</Label>
              <div className="flex gap-2 items-center">
                <Select value={selectedTag} onValueChange={setSelectedTag}>
                  <SelectTrigger className="flex-1 text-xs">
                    <SelectValue placeholder="선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="서울" className="text-xs">
                      서울
                    </SelectItem>
                    <SelectItem value="코리아라인" className="text-xs">
                      코리아라인
                    </SelectItem>
                    <SelectItem value="그룹메이" className="text-xs">
                      그룹메이
                    </SelectItem>
                  </SelectContent>
                </Select>
                <button
                  type="button"
                  className="text-xs whitespace-nowrap"
                  style={{ color: "#2A4B9B" }}
                >
                  새 태그 만들기
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                className="text-xs flex items-center gap-1"
                style={{ color: "#2A4B9B" }}
              >
                <Plus className="w-3 h-3" />
                입력항목 추가
              </button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-gray-100">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="text-xs"
          >
            취소
          </Button>
          <Button
            onClick={handleSave}
            className="text-xs"
            style={{ backgroundColor: "#93C5FD", color: "#1E40AF" }}
          >
            저장
          </Button>
          <Button
            onClick={handleSaveAndContinue}
            className="text-xs"
            style={{ backgroundColor: "#93C5FD", color: "#1E40AF" }}
          >
            저장 후 계속 추가
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}