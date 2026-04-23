import { useState } from "react";
import { UserCircle } from "lucide-react";
import { EmployeesPage } from "../pages/hr/EmployeesPage";
import { OrganizationPage } from "../pages/hr/OrganizationPage";
import { WorkManagementPage } from "../pages/hr/WorkManagementPage";
import { HRSettingsPage } from "../pages/hr/HRSettingsPage";
import { PositionsPage } from "../pages/hr/PositionsPage";
import { WorkTypesPage } from "../pages/hr/WorkTypesPage";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

export function HRPage() {
  const [activeSubMenu, setActiveSubMenu] = useState("employees");
  const [showProfileUploadDialog, setShowProfileUploadDialog] = useState(false);
  const [uploadCriteria, setUploadCriteria] = useState("id");

  const subMenus = [
    { id: "employees", label: "임직원관리" },
    { id: "organization", label: "조직관리" },
    { id: "work-management", label: "전사근무관리" },
    { id: "hr-settings", label: "인사설정관리" },
    { id: "positions", label: "직위/직무설정" },
    { id: "work-types", label: "근로형태" },
  ];

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left Sidebar - Sub Menu */}
      <div className="w-56 border-r border-gray-100 bg-white">
        {/* Title with Icon */}
        <div className="flex items-center gap-2 py-4 px-6">
          <UserCircle className="h-4 w-4" style={{ color: "#2A4B9B" }} />
          <h2 className="text-sm" style={{ color: "#2A4B9B" }}>
            인사관리
          </h2>
        </div>

        {/* Separator */}
        <div className="px-4 mb-2">
          <div className="border-b border-gray-200"></div>
        </div>

        {/* Sub Menu */}
        <nav className="px-4 space-y-1">
          {subMenus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setActiveSubMenu(menu.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeSubMenu === menu.id
                  ? ""
                  : "hover:bg-gray-50"
              }`}
              style={
                activeSubMenu === menu.id
                  ? { backgroundColor: "#F0F4FB", color: "#2A4B9B" }
                  : { color: "#374151" }
              }
            >
              {menu.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 bg-white overflow-auto">
        {activeSubMenu === "employees" && <EmployeesPage />}
        {activeSubMenu === "organization" && <OrganizationPage />}
        {activeSubMenu === "work-management" && <WorkManagementPage />}
        {activeSubMenu === "hr-settings" && <HRSettingsPage />}
        {activeSubMenu === "positions" && <PositionsPage />}
        {activeSubMenu === "work-types" && <WorkTypesPage />}
      </main>

      {/* Profile Picture Bulk Upload Dialog */}
      <Dialog open={showProfileUploadDialog} onOpenChange={setShowProfileUploadDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-gray-900">프로필 사진 일괄 등록</DialogTitle>
            <DialogDescription className="sr-only">
              프로필 사진을 압축파일로 일괄 등록할 수 있습니다.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Instructions */}
            <div className="space-y-2 text-sm text-gray-700">
              <p>압축파일 프로필 사진을 일괄등록할 수 있습니다.</p>
              <p>
                등록 기준 ID 또는 사번으로 선택하여, 등록할 이미지의 파일이름을 기준에 따라 저장한 후, zip파일로 만들어 등록하세요.
              </p>
              <p>
                등록 가능한 이미지 종류는 jpeg, jpg, gif, png, bmp이며, 최대 권장 사이즈는 330x330px(10MB미만)입니다.
              </p>
            </div>

            {/* Selection */}
            <div>
              <Label className="text-sm mb-2 block">등록 기준 선택</Label>
              <RadioGroup value={uploadCriteria} onValueChange={setUploadCriteria}>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="id" id="upload-id" />
                    <Label htmlFor="upload-id" className="text-sm cursor-pointer">
                      ID
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="empno" id="upload-empno" />
                    <Label htmlFor="upload-empno" className="text-sm cursor-pointer">
                      사번
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* File Upload */}
            <div>
              <Label className="text-sm mb-2 block">파일 선택</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="압축 파일을 선택하세요 (*.zip)"
                  className="flex-1 h-9 text-sm"
                  readOnly
                />
                <button className="text-sm text-[#1FC5A8] hover:underline whitespace-nowrap">
                  불러오기
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
