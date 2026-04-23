import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link,
  Image as ImageIcon,
  Paperclip,
  ChevronDown,
  ChevronUp,
  X,
  Smile,
  Type,
  Settings,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";

export function ComposeMailForm() {
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [bcc, setBcc] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);
  const [saveLocation, setSaveLocation] = useState("pc");

  const handleSend = () => {
    console.log("메일 전송:", {
      to,
      cc,
      bcc,
      subject,
      body,
      attachments,
    });
  };

  const handleFileAttach = () => {
    const fileName = "example-file.pdf";
    setAttachments([...attachments, fileName]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Action Bar */}
      <div className="flex-shrink-0 border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-1">
          <button className="px-6 py-1.5 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors text-sm">
            보내기
          </button>
          <button className="px-6 py-1.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
            예약
          </button>
          <button className="px-6 py-1.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
            임시저장
          </button>
          <button className="px-6 py-1.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
            전달하기
          </button>
          <button className="px-6 py-1.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
            환경설정
          </button>
        </div>
      </div>

      {/* Form Content */}
      <ScrollArea className="flex-1">
        <div className="p-6">
          {/* To Field */}
          <div className="mb-3">
            <div className="flex items-center gap-3">
              <div className="text-sm w-20 flex-shrink-0 text-gray-900">
                <strong>받는사람</strong>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder=""
                  className="w-full text-sm h-8 px-2 py-1 bg-transparent border-0 border-b border-gray-300 outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors rounded-none"
                />
              </div>
              <Select defaultValue="addressbook">
                <SelectTrigger className="w-24 h-7 text-sm border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="addressbook">
                    주소록
                  </SelectItem>
                  <SelectItem value="recent">
                    최근 사용
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* CC Field */}
          <div className="mb-3">
            <div className="flex items-center gap-3">
              <div className="text-sm w-20 flex-shrink-0 text-gray-900">
                <strong>참조</strong>
              </div>
              <input
                type="text"
                value={cc}
                onChange={(e) => setCc(e.target.value)}
                placeholder=""
                className="flex-1 text-sm h-8 px-2 py-1 bg-transparent border-0 border-b border-gray-300 outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors rounded-none"
              />
            </div>
          </div>

          {/* BCC Field */}
          <div className="mb-3">
            <div className="flex items-center gap-3">
              <div className="text-sm w-20 flex-shrink-0 text-gray-900">
                <strong>숨은참조</strong>
              </div>
              <input
                type="text"
                value={bcc}
                onChange={(e) => setBcc(e.target.value)}
                placeholder=""
                className="flex-1 text-sm h-8 px-2 py-1 bg-transparent border-0 border-b border-gray-300 outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors rounded-none"
              />
            </div>
          </div>

          {/* Subject Field */}
          <div className="mb-4">
            <div className="flex items-center gap-3">
              <div className="text-sm w-20 flex-shrink-0 text-gray-900">
                <strong>제목</strong>
              </div>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder=""
                className="flex-1 text-sm h-8 px-2 py-1 bg-transparent border-0 border-b border-gray-300 outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors rounded-none"
              />
            </div>
          </div>

          {/* File Attachment Section */}
          <div className="mb-4">
            <div className="flex items-start gap-3">
              <div className="text-sm w-20 flex-shrink-0 text-gray-900 pt-2">
                <strong>파일첨부</strong>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <RadioGroup
                    value={saveLocation}
                    onValueChange={setSaveLocation}
                    className="flex items-center gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="pc" id="pc" />
                      <label
                        htmlFor="pc"
                        className="text-sm cursor-pointer"
                      >
                        내 PC
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        value="mybox"
                        id="mybox"
                      />
                      <label
                        htmlFor="mybox"
                        className="text-sm cursor-pointer"
                      >
                        MYBOX
                      </label>
                    </div>
                  </RadioGroup>
                  <div className="text-xs text-gray-500 ml-auto">
                    첨부된 파일(0개) / 대용량 0KB/200MB(10개)
                  </div>
                </div>

                {/* File Drop Zone */}
                <div
                  className="border-2 border-dashed border-gray-300 rounded p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
                  onClick={handleFileAttach}
                >
                  <p className="text-sm text-gray-500">
                    📎 파일을 마우스로 끌어오세요
                  </p>
                </div>

                {/* Attached Files */}
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {attachments.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 bg-gray-50 rounded"
                      >
                        <Paperclip className="h-4 w-4 text-gray-500" />
                        <span className="text-sm flex-1">
                          {file}
                        </span>
                        <button
                          onClick={() =>
                            removeAttachment(index)
                          }
                          className="text-gray-500 hover:text-gray-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Rich Text Editor Toolbar */}
          <div className="mb-2 p-2 bg-gray-100 border border-gray-300 rounded flex items-center gap-1">
            {/* Font */}
            <Select defaultValue="굴림">
              <SelectTrigger className="h-7 w-20 text-xs bg-white border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="굴림">굴림</SelectItem>
                <SelectItem value="맑은 고딕">
                  맑은 고딕
                </SelectItem>
                <SelectItem value="돋움">돋움</SelectItem>
              </SelectContent>
            </Select>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Font Size */}
            <Select defaultValue="14pt">
              <SelectTrigger className="h-7 w-16 text-xs bg-white border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="9pt">9pt</SelectItem>
                <SelectItem value="10pt">10pt</SelectItem>
                <SelectItem value="11pt">11pt</SelectItem>
                <SelectItem value="12pt">12pt</SelectItem>
                <SelectItem value="14pt">14pt</SelectItem>
                <SelectItem value="16pt">16pt</SelectItem>
              </SelectContent>
            </Select>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Text Formatting */}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Bold className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Italic className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Underline className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Strikethrough className="h-4 w-4" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Text Color */}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Type className="h-4 w-4" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Alignment */}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <AlignLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <AlignCenter className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <AlignRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <AlignJustify className="h-4 w-4" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Lists */}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <ListOrdered className="h-4 w-4" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            {/* Insert */}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Link className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <ImageIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Smile className="h-4 w-4" />
            </Button>

            <Separator
              orientation="vertical"
              className="h-5 mx-1 bg-gray-300"
            />

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-gray-200"
            >
              <Paperclip className="h-4 w-4" />
            </Button>

            <div className="ml-auto flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:bg-gray-200"
              >
                <span className="text-sm">↻</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:bg-gray-200"
              >
                <Settings className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:bg-gray-200"
              >
                <span className="text-sm">🔍</span>
              </Button>
            </div>
          </div>

          {/* Body Editor */}
          <div className="border border-gray-300 rounded bg-white">
            <Textarea
              placeholder=""
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full border-0 focus-visible:ring-0 resize-none p-4 bg-transparent text-sm"
              style={{ minHeight: "400px" }}
            />
          </div>

          {/* Bottom Tabs */}
          <div className="mt-2 flex items-center gap-0 border-t border-gray-300">
            <button
              className="px-5 py-2 text-xs border-r border-gray-300 bg-gray-100"
              style={{ color: "#333" }}
            >
              Editor
            </button>
            <button className="px-5 py-2 text-xs border-r border-gray-300 text-gray-600 hover:bg-gray-50">
              HTML
            </button>
            <button className="px-5 py-2 text-xs text-gray-600 hover:bg-gray-50">
              TEXT
            </button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}