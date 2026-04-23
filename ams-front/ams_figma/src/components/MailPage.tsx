import { useState } from "react";
import { Resizable } from "re-resizable";
import {
  Inbox,
  Send,
  FileText,
  AlertOctagon,
  Trash2,
  Search,
  Star,
  Paperclip,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Archive,
  Flag,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { ComposeMailForm } from "./ComposeMailForm";

interface Email {
  id: number;
  sender: string;
  subject: string;
  preview: string;
  date: string;
  time: string;
  isRead: boolean;
  hasAttachment: boolean;
  isStarred: boolean;
}

export function MailPage() {
  const [selectedFolder, setSelectedFolder] = useState("inbox");
  const [selectedEmail, setSelectedEmail] = useState<number | null>(1);
  const [selectedEmails, setSelectedEmails] = useState<number[]>([]);
  const [listWidth, setListWidth] = useState(450);
  const [isComposing, setIsComposing] = useState(false);

  const folders = [
    { id: "inbox", label: "받은메일함", icon: Inbox, count: 15 },
    { id: "sent", label: "보낸메일함", icon: Send, count: 0 },
    { id: "drafts", label: "임시보관함", icon: FileText, count: 3 },
    { id: "spam", label: "스팸메일함", icon: AlertOctagon, count: 5 },
    { id: "trash", label: "휴지통", icon: Trash2, count: 0 },
  ];

  const emails: Email[] = [
    {
      id: 1,
      sender: "2025사회@hansum.com",
      subject: "2025년 10월 회의 일정안내의 건 (재전송안내2)",
      preview: "안녕하세요. 2025년 10월 회의 일정안내드립니다...",
      date: "2025-10-24",
      time: "17:05",
      isRead: false,
      hasAttachment: true,
      isStarred: false,
    },
    {
      id: 2,
      sender: "jkd2535@hansum.com",
      subject: "2025년 11월 출장 일정안내 건",
      preview: "2025년 11월 출장 일정 관련하여...",
      date: "2025-10-24",
      time: "08:23",
      isRead: true,
      hasAttachment: false,
      isStarred: false,
    },
    {
      id: 3,
      sender: "it-team@hyds.com",
      subject: "시스템 점검 안내",
      preview: "금일 자정부터 새벽 2시까지 시스템 점검이 예정되어 있습니다...",
      date: "2025-10-23",
      time: "08:28",
      isRead: true,
      hasAttachment: false,
      isStarred: true,
    },
    {
      id: 4,
      sender: "hr@hyds.com",
      subject: "2025년 연말정산 안내",
      preview: "2025년 연말정산 관련 서류 제출 안내드립니다...",
      date: "2025-10-22",
      time: "14:15",
      isRead: true,
      hasAttachment: true,
      isStarred: false,
    },
    {
      id: 5,
      sender: "김철수",
      subject: "프로젝트 진행 상황 보고",
      preview: "안녕하세요. 이번 주 프로젝트 진행 상황 공유드립니다...",
      date: "2025-10-22",
      time: "09:47",
      isRead: true,
      hasAttachment: true,
      isStarred: false,
    },
  ];

  const selectedEmailData = emails.find((email) => email.id === selectedEmail);

  const toggleEmailSelection = (emailId: number) => {
    setSelectedEmails((prev) =>
      prev.includes(emailId)
        ? prev.filter((id) => id !== emailId)
        : [...prev, emailId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedEmails.length === emails.length) {
      setSelectedEmails([]);
    } else {
      setSelectedEmails(emails.map((e) => e.id));
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Sidebar - Folders */}
      <div className="w-56 border-r border-gray-100 bg-white">
        {/* Title with Icon */}
        <div className="flex items-center gap-2 py-4 px-6">
          <Inbox className="h-4 w-4" style={{ color: "#2A4B9B" }} />
          <h2 className="text-sm" style={{ color: "#2A4B9B" }}>
            메일
          </h2>
        </div>

        {/* Separator */}
        <div className="px-4 mb-2">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Mail Compose Button + Folders */}
        <div className="p-4">
          <Button
            className="w-full mb-4 text-white"
            style={{ backgroundColor: "#2A4B9B" }}
            onClick={() => {
              setIsComposing(true);
              setSelectedEmail(null);
            }}
          >
            메일 쓰기
          </Button>

          <nav className="space-y-1">
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => {
                  setSelectedFolder(folder.id);
                  setIsComposing(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                  selectedFolder === folder.id
                    ? "bg-blue-50"
                    : "hover:bg-gray-50"
                }`}
                style={
                  selectedFolder === folder.id
                    ? { backgroundColor: "#F0F4FB" }
                    : {}
                }
              >
                <div className="flex items-center gap-2">
                  <folder.icon
                    className="h-4 w-4"
                    style={{
                      color: selectedFolder === folder.id ? "#2A4B9B" : "#6B7280",
                    }}
                  />
                  <span
                    className="text-sm"
                    style={{
                      color: selectedFolder === folder.id ? "#2A4B9B" : "#374151",
                    }}
                  >
                    {folder.label}
                  </span>
                </div>
                {folder.count > 0 && (
                  <Badge
                    className="text-xs"
                    style={{
                      backgroundColor: "#1FC5A8",
                      color: "white",
                    }}
                  >
                    {folder.count}
                  </Badge>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Conditional Rendering: 2-column when composing, 3-column when viewing */}
      {isComposing ? (
        // 2-column layout: Folders + Compose Form
        <div className="flex-1 bg-white overflow-hidden">
          <ComposeMailForm />
        </div>
      ) : (
        <>
          {/* Middle - Email List (Resizable) */}
          <Resizable
        size={{ width: listWidth, height: "100%" }}
        onResizeStop={(e, direction, ref, d) => {
          setListWidth(listWidth + d.width);
        }}
        minWidth={300}
        maxWidth={800}
        enable={{
          top: false,
          right: true,
          bottom: false,
          left: false,
          topRight: false,
          bottomRight: false,
          bottomLeft: false,
          topLeft: false,
        }}
        handleStyles={{
          right: {
            width: "4px",
            right: "0px",
            cursor: "col-resize",
            backgroundColor: "transparent",
            transition: "background-color 0.2s",
          },
        }}
        handleClasses={{
          right: "hover:bg-blue-200",
        }}
        className="flex flex-col border-r border-gray-100 bg-white"
      >
        {/* Toolbar */}
        <div className="border-b border-gray-100 p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={selectedEmails.length === emails.length}
                onCheckedChange={toggleSelectAll}
              />
              <Button variant="ghost" size="sm">
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Archive className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Trash2 className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-4" />
              <span className="text-sm text-muted-foreground">
                22-30개 / 158개
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="메일 검색"
              className="pl-10 bg-gray-50 border-gray-200"
            />
          </div>
        </div>

        {/* Email List */}
        <ScrollArea className="flex-1">
          <div className="divide-y divide-gray-100">
            {emails.map((email) => (
              <div
                key={email.id}
                onClick={() => {
                  setSelectedEmail(email.id);
                  setIsComposing(false);
                }}
                className={`flex items-start gap-3 p-4 cursor-pointer transition-colors ${
                  selectedEmail === email.id
                    ? "bg-blue-50 border-l-4"
                    : "hover:bg-gray-50"
                }`}
                style={
                  selectedEmail === email.id
                    ? {
                        backgroundColor: "#F0F4FB",
                        borderLeftColor: "#2A4B9B",
                      }
                    : {}
                }
              >
                <Checkbox
                  checked={selectedEmails.includes(email.id)}
                  onCheckedChange={() => toggleEmailSelection(email.id)}
                  onClick={(e) => e.stopPropagation()}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="mt-1"
                >
                  <Star
                    className={`h-4 w-4 ${
                      email.isStarred
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-400"
                    }`}
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <span
                      className={`text-sm ${
                        email.isRead ? "text-gray-600" : ""
                      }`}
                      style={
                        !email.isRead
                          ? { color: "#2A4B9B", fontWeight: 600 }
                          : {}
                      }
                    >
                      {email.sender}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{email.time}</span>
                      {email.hasAttachment && (
                        <Paperclip className="h-3 w-3" />
                      )}
                    </div>
                  </div>
                  <div
                    className={`text-sm mb-1 ${
                      email.isRead ? "text-gray-600" : ""
                    }`}
                    style={
                      !email.isRead
                        ? { color: "#2A4B9B", fontWeight: 600 }
                        : {}
                    }
                  >
                    {email.subject}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {email.preview}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Pagination */}
        <div className="border-t border-gray-100 p-2 flex items-center justify-center">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              «
            </Button>
            <Button variant="ghost" size="sm">
              ‹
            </Button>
            <Button variant="ghost" size="sm" style={{ color: "#2A4B9B" }}>
              1
            </Button>
            <Button variant="ghost" size="sm">
              2
            </Button>
            <Button variant="ghost" size="sm">
              3
            </Button>
            <Button variant="ghost" size="sm">
              ›
            </Button>
            <Button variant="ghost" size="sm">
              »
            </Button>
          </div>
        </div>
      </Resizable>

          {/* Right - Email Detail */}
          <div className="flex-1 bg-white overflow-hidden">
            {selectedEmailData ? (
          <div className="flex flex-col h-full">
            {/* Email Header */}
            <div className="border-b border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl pr-4" style={{ color: "#2A4B9B" }}>
                  {selectedEmailData.subject}
                </h2>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm">
                    <Flag className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      보낸사람
                    </p>
                    <p className="text-sm">{selectedEmailData.sender}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {selectedEmailData.date} {selectedEmailData.time}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">받는사람</p>
                  <p className="text-sm">
                    2025사회@hansum.com, 현수000hh@hansum.com
                  </p>
                </div>

                {selectedEmailData.hasAttachment && (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-xs"
                      style={{ borderColor: "#2A4B9B", color: "#2A4B9B" }}
                    >
                      <Paperclip className="h-3 w-3 mr-1" />
                      첨부파일
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      2025년 한국 회의자료 최종본.xlsx
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Email Body */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                <p>안녕하세요.</p>
                <p>
                  2025-10-24 08:22 보낸 메일 내용입니다.
                  <br />
                  회의 일정이 변경되어 재전송 드립니다.
                </p>

                <p className="text-sm text-muted-foreground mt-6">
                  업무일정 분석 및 회의
                </p>

                <div className="border border-gray-200 rounded-lg p-4">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr>
                        <td
                          className="py-2 px-3"
                          style={{
                            backgroundColor: "#FFD966",
                            border: "1px solid #D9D9D9",
                          }}
                        >
                          회의일자
                        </td>
                        <td
                          className="py-2 px-3"
                          style={{
                            backgroundColor: "#FFD966",
                            border: "1px solid #D9D9D9",
                          }}
                        >
                          2025.09.24 ~ 2025.10.23
                        </td>
                      </tr>
                      <tr>
                        <td
                          className="py-2 px-3"
                          style={{
                            backgroundColor: "#FFD966",
                            border: "1px solid #D9D9D9",
                          }}
                        >
                          요일
                        </td>
                        <td
                          className="py-2 px-3"
                          style={{ border: "1px solid #D9D9D9" }}
                        >
                          목요일
                        </td>
                      </tr>
                      <tr>
                        <td
                          className="py-2 px-3"
                          style={{ border: "1px solid #D9D9D9" }}
                        >
                          장소
                        </td>
                        <td
                          className="py-2 px-3"
                          style={{ border: "1px solid #D9D9D9" }}
                        >
                          111
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="mt-6">참고 하여 주시기 바랍니다.</p>
                <p>감사합니다.</p>

                <Separator className="my-6" />

                <div className="text-xs text-muted-foreground space-y-1">
                  <p>※ 2025년 10월 출장 일정안내 건 ※</p>
                  <p>2025-10-24 08:17</p>
                </div>
              </div>
            </ScrollArea>

            {/* Action Buttons */}
            <div className="border-t border-gray-100 p-4">
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  className="text-white"
                  style={{ backgroundColor: "#2A4B9B" }}
                >
                  답장
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  style={{ borderColor: "#2A4B9B", color: "#2A4B9B" }}
                >
                  전달
                </Button>
                <Button size="sm" variant="outline">
                  삭제
                </Button>
              </div>
            </div>
          </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">메일을 선택해주세요</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
