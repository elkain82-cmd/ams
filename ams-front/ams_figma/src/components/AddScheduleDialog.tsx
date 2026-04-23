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
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface AddScheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate?: Date;
}

export function AddScheduleDialog({ open, onOpenChange, selectedDate }: AddScheduleDialogProps) {
  const [isAllDay, setIsAllDay] = useState(true);
  const [selectedCalendar, setSelectedCalendar] = useState("전사 일정");

  const formatDate = (date: Date | undefined) => {
    if (!date) return "2025-11-10";
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleSave = () => {
    // Save logic here
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-full">
        <DialogHeader>
          <DialogTitle>일정 추가</DialogTitle>
          <DialogDescription className="sr-only">
            새로운 일정을 추가합니다.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {/* Calendar Selection */}
          <div className="flex items-center gap-6">
            <Label className="text-sm w-20 flex-shrink-0">내 캘린더</Label>
            <Select value={selectedCalendar} onValueChange={setSelectedCalendar}>
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="전사 일정">전사 일정</SelectItem>
                <SelectItem value="선택 일정">선택 일정</SelectItem>
                <SelectItem value="모든 중요 일정">모든 중요 일정</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div className="flex items-center gap-6">
            <Label className="text-sm w-20 flex-shrink-0">제목</Label>
            <div className="flex-1">
              <Input placeholder="제목을 입력하세요." className="text-sm h-9" />
            </div>
          </div>

          {/* Date & Time */}
          <div className="flex items-start gap-6">
            <Label className="text-sm w-20 flex-shrink-0 pt-2">일시</Label>
            <div className="flex-1 space-y-3">
              {/* From Date/Time */}
              <div className="flex items-center gap-2">
                <Input 
                  type="date" 
                  defaultValue={formatDate(selectedDate)}
                  className="h-9 text-sm flex-1"
                />
                {!isAllDay && (
                  <Select defaultValue="12:00">
                    <SelectTrigger className="h-9 text-sm w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0:00">오전 12:00</SelectItem>
                      <SelectItem value="1:00">오전 1:00</SelectItem>
                      <SelectItem value="2:00">오전 2:00</SelectItem>
                      <SelectItem value="3:00">오전 3:00</SelectItem>
                      <SelectItem value="4:00">오전 4:00</SelectItem>
                      <SelectItem value="5:00">오전 5:00</SelectItem>
                      <SelectItem value="6:00">오전 6:00</SelectItem>
                      <SelectItem value="7:00">오전 7:00</SelectItem>
                      <SelectItem value="8:00">오전 8:00</SelectItem>
                      <SelectItem value="9:00">오전 9:00</SelectItem>
                      <SelectItem value="10:00">오전 10:00</SelectItem>
                      <SelectItem value="11:00">오전 11:00</SelectItem>
                      <SelectItem value="12:00">오후 12:00</SelectItem>
                      <SelectItem value="13:00">오후 1:00</SelectItem>
                      <SelectItem value="14:00">오후 2:00</SelectItem>
                      <SelectItem value="15:00">오후 3:00</SelectItem>
                      <SelectItem value="16:00">오후 4:00</SelectItem>
                      <SelectItem value="17:00">오후 5:00</SelectItem>
                      <SelectItem value="18:00">오후 6:00</SelectItem>
                      <SelectItem value="19:00">오후 7:00</SelectItem>
                      <SelectItem value="20:00">오후 8:00</SelectItem>
                      <SelectItem value="21:00">오후 9:00</SelectItem>
                      <SelectItem value="22:00">오후 10:00</SelectItem>
                      <SelectItem value="23:00">오후 11:00</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>

              {/* To Date/Time */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 w-6">~</span>
                <Input 
                  type="date" 
                  defaultValue={formatDate(selectedDate)}
                  className="h-9 text-sm flex-1"
                />
                {!isAllDay && (
                  <Select defaultValue="13:00">
                    <SelectTrigger className="h-9 text-sm w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0:00">오전 12:00</SelectItem>
                      <SelectItem value="1:00">오전 1:00</SelectItem>
                      <SelectItem value="2:00">오전 2:00</SelectItem>
                      <SelectItem value="3:00">오전 3:00</SelectItem>
                      <SelectItem value="4:00">오전 4:00</SelectItem>
                      <SelectItem value="5:00">오전 5:00</SelectItem>
                      <SelectItem value="6:00">오전 6:00</SelectItem>
                      <SelectItem value="7:00">오전 7:00</SelectItem>
                      <SelectItem value="8:00">오전 8:00</SelectItem>
                      <SelectItem value="9:00">오전 9:00</SelectItem>
                      <SelectItem value="10:00">오전 10:00</SelectItem>
                      <SelectItem value="11:00">오전 11:00</SelectItem>
                      <SelectItem value="12:00">오후 12:00</SelectItem>
                      <SelectItem value="13:00">오후 1:00</SelectItem>
                      <SelectItem value="14:00">오후 2:00</SelectItem>
                      <SelectItem value="15:00">오후 3:00</SelectItem>
                      <SelectItem value="16:00">오후 4:00</SelectItem>
                      <SelectItem value="17:00">오후 5:00</SelectItem>
                      <SelectItem value="18:00">오후 6:00</SelectItem>
                      <SelectItem value="19:00">오후 7:00</SelectItem>
                      <SelectItem value="20:00">오후 8:00</SelectItem>
                      <SelectItem value="21:00">오후 9:00</SelectItem>
                      <SelectItem value="22:00">오후 10:00</SelectItem>
                      <SelectItem value="23:00">오후 11:00</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                <div className="flex items-center gap-1.5">
                  <Checkbox 
                    id="allday" 
                    checked={isAllDay}
                    onCheckedChange={(checked) => setIsAllDay(checked as boolean)}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="allday" className="text-sm cursor-pointer whitespace-nowrap">
                    종일
                  </Label>
                </div>
              </div>

              {/* Repeat */}
              <div>
                <Select defaultValue="none">
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">반복 안 함</SelectItem>
                    <SelectItem value="daily">매일</SelectItem>
                    <SelectItem value="weekly">매주</SelectItem>
                    <SelectItem value="monthly">매월</SelectItem>
                    <SelectItem value="yearly">매년</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex items-start gap-6">
            <Label className="text-sm w-20 flex-shrink-0 pt-2">내용</Label>
            <div className="flex-1">
              <Textarea
                placeholder="내용을 입력하세요."
                className="min-h-[100px] text-sm resize-none"
              />
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-6">
            <Label className="text-sm w-20 flex-shrink-0">장소</Label>
            <div className="flex-1">
              <Input placeholder="장소를 입력하세요." className="text-sm h-9" />
            </div>
          </div>

          {/* File Attachment */}
          <div className="flex items-center gap-6">
            <Label className="text-sm w-20 flex-shrink-0">파일 첨부</Label>
            <div className="flex-1 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                className="h-8 px-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <Plus className="w-4 h-4 mr-1" />
                추가
              </Button>
              <span className="text-xs text-gray-500">(0.00MB/200MB)</span>
            </div>
          </div>

          {/* Notification */}
          <div className="flex items-center gap-6">
            <Label className="text-sm w-20 flex-shrink-0">알림</Label>
            <div className="flex-1">
              <Button
                type="button"
                variant="ghost"
                className="h-8 px-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <Plus className="w-4 h-4 mr-1" />
                추가
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-center gap-3 pt-6 border-t mt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="h-9 px-8 text-sm"
          >
            취소
          </Button>
          <Button
            onClick={handleSave}
            className="h-9 px-8 text-sm text-white"
            style={{ backgroundColor: "#2A4B9B" }}
          >
            저장
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}