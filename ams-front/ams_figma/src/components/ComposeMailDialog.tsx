import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  X,
  ChevronDown,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Link,
  Image as ImageIcon,
  Table,
  Paperclip,
  Undo,
  Redo,
  Type,
  Palette,
  Save,
  Printer,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ComposeMailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ComposeMailDialog({
  open,
  onOpenChange,
}: ComposeMailDialogProps) {
  const [activeTab, setActiveTab] = useState("메일");
  const [sender, setSender] = useState("");
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);

  const handleSend = () => {
    console.log("메일 전송:", { sender, to, cc, subject, body, attachments });
    onOpenChange(false);
    resetForm();
  };

  const handleSaveDraft = () => {
    console.log("임시저장");
  };

  const handleFileAttach = () => {
    const fileName = "example-file.pdf";
    setAttachments([...attachments, fileName]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setSender("");
    setTo("");
    setCc("");
    setSubject("");
    setBody("");
    setAttachments([]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-[90vw] w-[1600px] h-[95vh] p-0 gap-0 flex flex-col" aria-describedby={undefined}>
        <DialogTitle className="sr-only">새 메일 작성</DialogTitle>
        <DialogDescription className="sr-only">
          새 메일을 작성하고 받는 사람, 제목, 내용을 입력하세요.
        </DialogDescription>
        
        {/* Header with Title and Tabs */}
        <div className="flex-shrink-0" style={{ backgroundColor: "#1FC5A8" }}>
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-6">
              <span className="text-white">메일 쓰기</span>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="bg-transparent h-auto p-0 gap-4">
                  <TabsTrigger 
                    value="메일"
                    className="data-[state=active]:bg-white/20 bg-transparent text-white hover:bg-white/10 border-0 rounded px-3 py-1.5 text-sm"
                  >
                    메일
                  </TabsTrigger>
                  <TabsTrigger 
                    value="임시저장"
                    className="data-[state=active]:bg-white/20 bg-transparent text-white hover:bg-white/10 border-0 rounded px-3 py-1.5 text-sm"
                  >
                    임시저장
                  </TabsTrigger>
                  <TabsTrigger 
                    value="보낸"
                    className="data-[state=active]:bg-white/20 bg-transparent text-white hover:bg-white/10 border-0 rounded px-3 py-1.5 text-sm"
                  >
                    보낸
                  </TabsTrigger>
                  <TabsTrigger 
                    value="미리보기"
                    className="data-[state=active]:bg-white/20 bg-transparent text-white hover:bg-white/10 border-0 rounded px-3 py-1.5 text-sm"
                  >
                    미리보기
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white">
          <div className="px-8 py-4 space-y-3 flex-shrink-0 bg-gray-50">
            {/* Sender Field */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700 min-w-[100px]">보낸 사람</div>
              <Select value={sender} onValueChange={setSender}>
                <SelectTrigger className="w-[400px] bg-white">
                  <SelectValue placeholder="2017209@partners.hanaer.co" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2017209@partners.hanaer.co">2017209@partners.hanaer.co</SelectItem>
                  <SelectItem value="other@ams.com">other@ams.com</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* To Field */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700 min-w-[100px]">받는 사람</div>
              <Select value={to} onValueChange={setTo}>
                <SelectTrigger className="flex-1 bg-white">
                  <SelectValue placeholder="주소록" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user1@example.com">user1@example.com</SelectItem>
                  <SelectItem value="user2@example.com">user2@example.com</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="bg-white"
              >
                +
              </Button>
            </div>

            {/* CC Field */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700 min-w-[100px]">참조</div>
              <Input
                type="text"
                value={cc}
                onChange={(e) => setCc(e.target.value)}
                className="flex-1 bg-white"
              />
              <Button
                variant="outline"
                size="sm"
                className="bg-white"
              >
                +
              </Button>
            </div>

            {/* Subject Field */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700 min-w-[100px]">제목</div>
              <Input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 bg-white"
              />
            </div>
          </div>

          {/* Attachment Options */}
          <div className="px-8 py-3 border-y border-gray-200 flex items-center gap-6 flex-shrink-0 bg-white">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="inline"
                defaultChecked
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="inline" className="text-sm text-gray-700">
                본문
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="individual"
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="individual" className="text-sm text-gray-700">
                개별첨부 송신
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="large"
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="large" className="text-sm text-gray-700">
                대용량 첨부
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="security"
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="security" className="text-sm text-gray-700">
                보안 메일
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="receipt"
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="receipt" className="text-sm text-gray-700">
                받은편지함
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="preview"
                className="accent-[#1FC5A8]"
              />
              <label htmlFor="preview" className="text-sm text-gray-700">
                미리보기
              </label>
            </div>
          </div>

          {/* File Upload Area */}
          <div className="px-8 py-3 border-b border-gray-200 flex items-center gap-3 flex-shrink-0 bg-white">
            <Button
              variant="outline"
              size="sm"
              className="text-sm"
              onClick={handleFileAttach}
            >
              파일 PC
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-sm"
            >
              클립보드 삽입 추가
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-sm"
            >
              대용량 파일 전송
            </Button>
            <div className="flex-1 flex items-center gap-2">
              <span className="text-xs text-gray-500">내용 보내기</span>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                자동 잘림 방지
              </Button>
            </div>
          </div>

          {/* Attachments Display */}
          {attachments.length > 0 && (
            <div className="px-8 py-3 border-b border-gray-200 flex-shrink-0 bg-gray-50">
              <div className="flex flex-wrap gap-2">
                {attachments.map((file, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="pl-3 pr-2 py-1.5 gap-2 bg-white"
                  >
                    <Paperclip className="h-3 w-3" />
                    <span className="text-xs">{file}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4 p-0 hover:bg-transparent"
                      onClick={() => removeAttachment(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Rich Text Editor Toolbar */}
          <div className="px-8 py-2 border-b border-gray-200 flex items-center gap-1 flex-shrink-0 bg-white">
            <Button variant="ghost" size="sm" className="h-7 px-2">
              <Save className="h-3.5 w-3.5 mr-1" />
              <span className="text-xs">저장</span>
            </Button>
            <Button variant="ghost" size="sm" className="h-7 px-2">
              <Printer className="h-3.5 w-3.5 mr-1" />
              <span className="text-xs">TD</span>
            </Button>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Font and Size */}
            <Select defaultValue="맑은고딕">
              <SelectTrigger className="h-7 w-[100px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="맑은고딕">맑은고딕</SelectItem>
                <SelectItem value="굴림">굴림</SelectItem>
                <SelectItem value="돋움">돋움</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="14px">
              <SelectTrigger className="h-7 w-[70px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="12px">12px</SelectItem>
                <SelectItem value="14px">14px</SelectItem>
                <SelectItem value="16px">16px</SelectItem>
                <SelectItem value="18px">18px</SelectItem>
              </SelectContent>
            </Select>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Text Formatting */}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Bold className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Italic className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Underline className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Strikethrough className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Type className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Palette className="h-3.5 w-3.5" />
            </Button>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Alignment */}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <AlignLeft className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <AlignCenter className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <AlignRight className="h-3.5 w-3.5" />
            </Button>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Lists */}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <List className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <ListOrdered className="h-3.5 w-3.5" />
            </Button>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Insert */}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Link className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <ImageIcon className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Table className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Paperclip className="h-3.5 w-3.5" />
            </Button>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Undo/Redo */}
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Undo className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Redo className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Body Editor */}
          <div className="overflow-auto bg-gray-50" style={{ height: "calc(95vh - 420px)" }}>
            <div className="p-8">
              <div className="bg-white min-h-[600px] p-6">
                <Textarea
                  placeholder="메일 내용을 입력하세요..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="min-h-[600px] w-full border-0 focus-visible:ring-0 resize-none p-0 text-sm bg-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-gray-200 flex items-center justify-between flex-shrink-0 bg-white">
          <div className="flex items-center gap-2">
            <Button
              className="text-white px-6"
              style={{ backgroundColor: "#1FC5A8" }}
              onClick={handleSend}
              disabled={!to || !subject}
            >
              보내기
            </Button>
            <Button variant="outline" onClick={handleSaveDraft}>
              임시저장
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              취소
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
