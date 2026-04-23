import { useState } from "react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { FormCreate } from "./FormCreate";

interface Form {
  id: string;
  type: string;
  formId: string;
  formName: string;
  description: string;
  status: string;
  documentBox: string;
  periodManagement: string;
}

export function FormManagement() {
  const [view, setView] = useState<"list" | "create">("list");
  const [activeTab, setActiveTab] = useState("양식생성");
  const [selectedCategory, setSelectedCategory] = useState("모든 분류");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedForms, setSelectedForms] = useState<string[]>([]);

  const tabs = ["양식생성", "분류설정", "DB 유닛", "사내전자결재규정", "샘플양식", "결재연동"];

  const forms: Form[] = [
    {
      id: "1",
      type: "시스템",
      formId: "H4",
      formName: "휴가신청서",
      description: "휴가신청서",
      status: "사용",
      documentBox: "",
      periodManagement: "인사",
    },
    {
      id: "2",
      type: "시스템",
      formId: "H1-01",
      formName: "지출 결의서",
      description: "지출결의서",
      status: "사용",
      documentBox: "공통",
      periodManagement: "전자결재",
    },
  ];

  const toggleFormSelection = (formId: string) => {
    setSelectedForms((prev) =>
      prev.includes(formId)
        ? prev.filter((id) => id !== formId)
        : [...prev, formId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedForms.length === forms.length) {
      setSelectedForms([]);
    } else {
      setSelectedForms(forms.map((f) => f.id));
    }
  };

  if (view === "create") {
    return <FormCreate onBack={() => setView("list")} />;
  }

  return (
    <div className="flex-1 overflow-auto px-6 py-6">
      <h1 className="text-lg mb-6">양식함 관리</h1>

      {/* Buttons */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              if (tab === "양식생성") {
                setView("create");
              }
            }}
            className="px-4 py-2 text-sm rounded border bg-white text-gray-700 border-gray-300 hover:bg-gray-50 transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filter Section */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">모두</label>
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-40 h-8 border-gray-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="모든 분류">모든 분류</SelectItem>
            <SelectItem value="시스템">시스템</SelectItem>
            <SelectItem value="오피스">오피스</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1 max-w-md ml-auto">
          <Input
            type="text"
            placeholder="양식명, 양식 ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-8 pl-3 pr-8 border-gray-200"
          />
          <Search className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Table */}
      <div className="border-t border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-center py-3 px-4 w-12">
                <Checkbox
                  checked={selectedForms.length === forms.length}
                  onCheckedChange={toggleSelectAll}
                />
              </th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-24">구분</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-24">양식 ID</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700">양식명</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700">설명</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-20">상태</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-32">결재 분류</th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-28">기안 위치</th>
            </tr>
          </thead>
          <tbody>
            {forms.map((form) => (
              <tr key={form.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="text-center py-3 px-4">
                  <Checkbox
                    checked={selectedForms.includes(form.id)}
                    onCheckedChange={() => toggleFormSelection(form.id)}
                  />
                </td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.type}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.formId}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.formName}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.description}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.status}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.documentBox}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{form.periodManagement}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-gray-600">전체 ☆ 25</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200">
            1
          </Button>
          <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200">
            2
          </Button>
          <span className="text-sm text-gray-600">...</span>
        </div>
      </div>
    </div>
  );
}
