import { useState } from "react";
import { Info } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";

interface Admin {
  id: string;
  name: string;
  userId: string;
  department: string;
  registeredDate: string;
  isActive: boolean;
  role: string;
}

export function ApprovalAdmin() {
  const [admins, setAdmins] = useState<Admin[]>([
    {
      id: "1",
      name: "남주연",
      userId: "nkjm",
      department: "삼성SDI 운영 사무관부",
      registeredDate: "2023-09-04",
      isActive: true,
      role: "전체 관리자",
    },
    {
      id: "2",
      name: "류성수",
      userId: "dam21c",
      department: "전북 IT사업 사무관부",
      registeredDate: "2023-07-16",
      isActive: true,
      role: "전체 관리자",
    },
    {
      id: "3",
      name: "홍영호",
      userId: "hyp6511",
      department: "한영디엔에스",
      registeredDate: "2023-07-16",
      isActive: true,
      role: "전체 관리자",
    },
  ]);

  const toggleAdminActive = (adminId: string) => {
    setAdmins((prev) =>
      prev.map((admin) =>
        admin.id === adminId ? { ...admin, isActive: !admin.isActive } : admin
      )
    );
  };

  return (
    <div className="flex-1 overflow-auto px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-lg">전자결재 관리자</h1>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="h-8 px-4 border-gray-300 text-sm"
        >
          모바일보기
        </Button>
      </div>

      {/* Info Message */}
      <div className="mb-6">
        <p className="text-xs text-black">
          전체 문서 설정 및 변경 관리하거나 않는 경우, [전체 문서 옵션] 1개부 문서 옵션, [문서 백업] 옵션까지 모두 삭제시 됩니다.
        </p>
      </div>

      {/* Section Header */}
      <div className="mb-4">
        <p className="text-xs text-black">● 관리자목록</p>
      </div>

      {/* Table */}
      <div className="border-t border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-24">
                이름
              </th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-32">
                아이디
              </th>
              <th className="text-left py-3 px-4 text-sm text-gray-700">
                소속
              </th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-32">
                등록일
              </th>
              <th className="text-center py-3 px-4 text-sm text-gray-700 w-20">
                
              </th>
              <th className="text-left py-3 px-4 text-sm text-gray-700 w-40">
                전체 문서 설정 및 배포
              </th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-sm text-gray-700">{admin.name}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{admin.userId}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{admin.department}</td>
                <td className="py-3 px-4 text-sm text-gray-700">{admin.registeredDate}</td>
                <td className="py-3 px-4 text-center">
                  <Checkbox
                    checked={admin.isActive}
                    onCheckedChange={() => toggleAdminActive(admin.id)}
                  />
                </td>
                <td className="py-3 px-4 text-sm text-gray-700">{admin.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="mt-4">
        <p className="text-sm text-gray-600">관리자 총: {admins.length}</p>
      </div>
    </div>
  );
}
