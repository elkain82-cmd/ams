"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, CaptionProps, useNavigation } from "react-day-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

import { cn } from "./utils";
import { buttonVariants } from "./button";

// 한국어 locale 정의 (date-fns 없이 직접 정의)
const ko = {
  localize: {
    month: (n: number) => {
      const months = [
        "1월", "2월", "3월", "4월", "5월", "6월",
        "7월", "8월", "9월", "10월", "11월", "12월"
      ];
      return months[n];
    },
    day: (n: number) => {
      const days = ["일", "월", "화", "수", "목", "금", "토"];
      return days[n];
    },
    dayPeriod: (n: number) => {
      return n === 0 ? "오전" : "오후";
    },
  },
  formatLong: {
    date: () => "yyyy년 MM월 dd일",
    time: () => "HH:mm:ss",
    dateTime: () => "yyyy년 MM월 dd일 HH:mm:ss",
  },
} as any;

// 커스텀 Caption 컴포넌트 - 드롭다운만 표시
function CustomCaption(props: CaptionProps) {
  const { goToMonth, nextMonth, previousMonth } = useNavigation();
  
  const currentMonth = props.displayMonth.getMonth();
  const currentYear = props.displayMonth.getFullYear();
  
  const handleMonthChange = (value: string) => {
    const newDate = new Date(props.displayMonth);
    newDate.setMonth(Number(value));
    goToMonth(newDate);
  };
  
  const handleYearChange = (value: string) => {
    const newDate = new Date(props.displayMonth);
    newDate.setFullYear(Number(value));
    goToMonth(newDate);
  };
  
  // 년도 목록 생성: 현재 표시된 년도를 중심으로 위(미래) 아래(과거) 정렬
  const generateYearOptions = () => {
    const years: number[] = [];
    const today = new Date();
    const todayYear = today.getFullYear();
    const maxFutureYear = todayYear + 10; // 현재 년도 +10까지만
    
    // 미래 년도들 (내림차순) - 드롭다운에서 위로 스크롤할 때 보임
    // 현재 표시된 년도가 maxFutureYear보다 크면 maxFutureYear까지만, 작으면 currentYear+1부터 maxFutureYear까지
    const startFutureYear = Math.min(currentYear + 1, maxFutureYear);
    for (let year = maxFutureYear; year >= startFutureYear; year--) {
      years.push(year);
    }
    
    // 현재 표시된 년도 추가
    years.push(currentYear);
    
    // 과거 년도들 (내림차순) - 드롭다운에서 아래로 스크롤할 때 보임
    for (let year = currentYear - 1; year >= 1900; year--) {
      years.push(year);
    }
    
    return years;
  };
  
  const yearOptions = generateYearOptions();
  
  return (
    <div className="flex justify-center items-center gap-2 pt-1 relative">
      <button
        type="button"
        disabled={!previousMonth}
        onClick={() => previousMonth && goToMonth(previousMonth)}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "size-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute left-1",
          !previousMonth && "opacity-25 cursor-not-allowed"
        )}
      >
        <ChevronLeft className="size-4" />
      </button>
      
      <div className="flex items-center gap-2">
        <Select
          value={currentMonth.toString()}
          onValueChange={handleMonthChange}
        >
          <SelectTrigger className="h-8 w-20 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 12 }, (_, i) => (
              <SelectItem key={i} value={i.toString()}>
                {i + 1}월
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={currentYear.toString()}
          onValueChange={handleYearChange}
        >
          <SelectTrigger className="h-8 w-20 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent 
            className="!max-h-[200px]" 
            position="item-aligned"
          >
            {yearOptions.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <button
        type="button"
        disabled={!nextMonth}
        onClick={() => nextMonth && goToMonth(nextMonth)}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "size-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute right-1",
          !nextMonth && "opacity-25 cursor-not-allowed"
        )}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  selected,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  // selected가 있으면 그 날짜의 월을 표시, 없으면 defaultMonth를 설정하지 않음
  // (react-day-picker는 defaultMonth가 없으면 현재 날짜를 표시하므로, 
  // selected가 없을 때는 명시적으로 설정하지 않음)
  
  return (
    <DayPicker
      locale={ko}
      weekStartsOn={1}
      showOutsideDays={showOutsideDays}
      selected={selected}
      {...(selected && { defaultMonth: selected })}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "hidden",
        nav: "hidden",
        nav_button: "hidden",
        nav_button_previous: "hidden",
        nav_button_next: "hidden",
        table: "w-full border-collapse space-x-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: cn(
          "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-range-end)]:rounded-r-md",
          props.mode === "range"
            ? "[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md"
            : "[&:has([aria-selected])]:rounded-md",
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "size-8 p-0 font-normal aria-selected:opacity-100",
        ),
        day_range_start:
          "day-range-start aria-selected:bg-primary aria-selected:text-primary-foreground",
        day_range_end:
          "day-range-end aria-selected:bg-primary aria-selected:text-primary-foreground",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        Caption: CustomCaption,
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("size-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("size-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  );
}

export { Calendar };
