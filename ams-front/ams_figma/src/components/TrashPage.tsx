import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

// Mock data for "내 캘린더" tab
const myCalendarTrashItems = [
  {
    id: "1",
    name: "서울",
    createdDate: "2024-03-19",
    deletedDate: "2025-04-04",
  },
];

interface TrashPageProps {
  onBack?: () => void;
}

export function TrashPage({ onBack }: TrashPageProps) {
  const [activeTab, setActiveTab] = useState("my");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(myCalendarTrashItems.map((item) => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, id]);
    } else {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    }
  };

  return (
    <div className="flex-1 bg-white">
      {/* Page Title */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
        )}
        <h1 className="text-lg text-gray-900">휴지통</h1>
      </div>

      {/* Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 bg-transparent border-b border-gray-100 rounded-none h-auto p-0 w-full justify-start">
            <TabsTrigger
              value="my"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              내 캘린더
            </TabsTrigger>
            <TabsTrigger
              value="shared"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2A4B9B] data-[state=active]:bg-transparent data-[state=active]:text-[#2A4B9B] px-4 py-2 text-sm"
            >
              공유 캘린더
            </TabsTrigger>
          </TabsList>

          {/* 내 캘린더 Tab */}
          <TabsContent value="my" className="mt-0">
            <div className="border border-gray-100">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="w-12 text-center">
                      <Checkbox
                        checked={
                          selectedItems.length === myCalendarTrashItems.length &&
                          myCalendarTrashItems.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="w-20 text-xs text-gray-1200 text-center">
                      이름
                    </TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">생성일</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">삭제일</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">
                      실행
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myCalendarTrashItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="text-center">
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={(checked) =>
                            handleSelectItem(item.id, checked as boolean)
                          }
                        />
                      </TableCell>
                      <TableCell className="text-xs text-gray-900">
                        {item.name}
                      </TableCell>
                      <TableCell className="text-xs text-gray-700 text-center">
                        {item.createdDate}
                      </TableCell>
                      <TableCell className="text-xs text-gray-700 text-center">
                        {item.deletedDate}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-3 text-xs border-gray-300"
                          >
                            복원
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-3 text-xs bg-gray-600 text-white border-gray-600 hover:bg-gray-700 hover:text-white"
                          >
                            삭제
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* 공유 캘린더 Tab */}
          <TabsContent value="shared" className="mt-0">
            <div className="border border-gray-100">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="w-12 text-center">
                      <Checkbox disabled />
                    </TableHead>
                    <TableHead className="text-xs text-gray-1000 text-center">
                      이름
                    </TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">관리자</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">삭제한 사람</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">생성일</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">삭제일</TableHead>
                    <TableHead className="text-xs text-gray-700 text-center">
                      설정
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12">
                      <p className="text-xs text-gray-500">
                        휴지통이 비어있습니다.
                      </p>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
