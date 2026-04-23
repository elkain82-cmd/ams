import { useState } from "react";
import { Plus, Search, ChevronRight, Star, User, Users, Building } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { AddContactDialog } from "./AddContactDialog";

// Mock data for contacts
const contacts = [
  {
    id: "1",
    name: "홍길동",
    email: "honggil@naver.com",
    phone: "",
    company: "",
    tags: ["율도국"],
  },
  {
    id: "2",
    name: "김민수",
    email: "minsoo@gmail.com",
    phone: "",
    company: "",
    tags: ["그룹웨어"],
  },
  {
    id: "3",
    name: "조나단",
    email: "jonadan@samsung.com",
    phone: "",
    company: "",
    tags: ["해외"],
  },
];

export function ContactsPage() {
  const [selectedCategory, setSelectedCategory] = useState("personal-all");
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedContacts(contacts.map((contact) => contact.id));
    } else {
      setSelectedContacts([]);
    }
  };

  const handleSelectContact = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedContacts([...selectedContacts, id]);
    } else {
      setSelectedContacts(selectedContacts.filter((contactId) => contactId !== id));
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <div className="w-64 border-r border-gray-100 p-4 overflow-y-auto">
        {/* Add Contact Button */}
        <Button 
          className="w-full h-10 mb-6 text-sm"
          style={{ backgroundColor: "#2A4B9B" }}
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          주소 추가
        </Button>

        {/* Favorite Contacts Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 px-2">
            <Star className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">중요 주소록</span>
          </div>
          
          <div className="space-y-1">
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ${
                selectedCategory === "personal-all" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("personal-all")}
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-xs text-gray-700">개인 주소록</span>
              </div>
            </div>
            
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "all" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("all")}
            >
              <span className="text-xs text-gray-700">전체</span>
            </div>
            
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "group-mail" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("group-mail")}
            >
              <span className="text-xs text-gray-700">그룹웨어</span>
            </div>
            
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "seoul" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("seoul")}
            >
              <span className="text-xs text-gray-700">율도국</span>
            </div>
            
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "enemai" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("enemai")}
            >
              <span className="text-xs text-gray-700">해외</span>
            </div>

            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "maneul" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("maneul")}
            >
              <span className="text-xs text-gray-700">미등록 태크</span>
            </div>
            
          </div>
        </div>

        {/* Shared Contacts Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 px-2">
            <Users className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-700">공휴 주소록</span>
          </div>
          
          <div className="space-y-1">
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "shared-all" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("shared-all")}
            >
              <span className="text-xs text-gray-700">전체</span>
            </div>
            
            <div
              className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50 ml-6 ${
                selectedCategory === "shared-maneul" ? "bg-gray-50" : ""
              }`}
              onClick={() => setSelectedCategory("shared-maneul")}
            >
              <span className="text-xs text-gray-700">미등록 태크</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="이름, 부서명, 이메일로 검색"
                className="pl-10 h-9 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="text-xs text-gray-600">
            개인 주소록 <span style={{ color: "#2A4B9B" }}>15</span>개
          </div>
        </div>

        {/* Table Area */}
        <div className="flex-1 overflow-auto p-6">
          <div className="border border-gray-100">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50">
                  <TableHead className="w-12 text-center">
                    <Checkbox
                      checked={
                        selectedContacts.length === contacts.length &&
                        contacts.length > 0
                      }
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead className="w-12 text-center"></TableHead>
                  <TableHead className="text-xs text-gray-700">
                    이름
                  </TableHead>
                  <TableHead className="text-xs text-gray-700">이메일</TableHead>
                  <TableHead className="text-xs text-gray-700">전화번호</TableHead>
                  <TableHead className="text-xs text-gray-700">회사</TableHead>
                  <TableHead className="text-xs text-gray-700">태그</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={selectedContacts.includes(contact.id)}
                        onCheckedChange={(checked) =>
                          handleSelectContact(contact.id, checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Star className="w-4 h-4 text-gray-300 cursor-pointer hover:text-yellow-500" />
                    </TableCell>
                    <TableCell className="text-xs text-gray-900">
                      {contact.name}
                    </TableCell>
                    <TableCell className="text-xs text-gray-700">
                      {contact.email}
                    </TableCell>
                    <TableCell className="text-xs text-gray-700">
                      {contact.phone}
                    </TableCell>
                    <TableCell className="text-xs text-gray-700">
                      {contact.company}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {contact.tags.map((tag, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs px-2 py-0.5 border-blue-200 text-blue-600 bg-blue-50"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {/* Add Contact Dialog */}
      <AddContactDialog 
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
