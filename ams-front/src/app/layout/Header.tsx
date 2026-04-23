import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Settings, LogOut } from "lucide-react";
import { Button } from "@components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";
import { Separator } from "@components/ui/separator";
import { AmsLogo } from "@components/common/AmsLogo";
import { useAuthStore } from "@store/useAuthStore";
import { authApi } from "@/features/auth/api/auth.api";
import { userApi } from "@/features/hr/api/user.api";
import { fileApi } from "@/features/file/api/file.api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@components/ui/alert-dialog";
// import useLoginRedirect from "@/store/useLoginRedirect";

const Header = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuthStore();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // 프로필 이미지 로드 (profileImgUrl이 없을 때만)
  // getEmployee는 로그인 ID(userId)를 받음. id가 숫자/undefined면 NaN 등으로 404 발생하므로 문자열일 때만 호출
  useEffect(() => {
    const loadProfileImage = async () => {
      const loginId =
        typeof user?.id === "string" && user.id.length > 0 ? user.id : null;
      if (loginId && !user?.profileImgUrl) {
        try {
          const userData = await userApi.getEmployee(loginId);
          if (userData?.profileImgUrl) {
            updateUser({ profileImgUrl: userData.profileImgUrl });
          }
        } catch (error) {
          // 프로필 이미지 로드 실패 시 무시 (fallback 표시)
        }
      }
    };
    loadProfileImage();
  }, [user?.id, user?.profileImgUrl, updateUser]);

  // useLoginRedirect(accessToken);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authApi.logout();
      localStorage.removeItem("ams-auth-storage");
      // 로그아웃 시 마지막 로그인 ID 제거 (보안상 초기화)
      try {
        localStorage.removeItem('lastUserId');
      } catch (error) {
        console.warn('Failed to remove lastUserId:', error);
      }
      navigate("/login");
    } catch (error: any) {
      console.error("Logout error:", error);
      alert(
        error.response?.data?.message || "로그아웃 중 오류가 발생했습니다."
      );
    } finally {
      setIsLoggingOut(false);
      setShowLogoutDialog(false);
    }
  };

  // 날짜 포맷팅
  const today = new Date();
  const dateString = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일 ${
    ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"][
      today.getDay()
    ]
  }`;

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm"
      style={{
        background: "linear-gradient(to bottom, #ffffff 0%, #fafafa 100%)",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
        <div className="flex items-center gap-3 md:gap-6">
          <button
            onClick={() => navigate("/")}
            className="hover:opacity-80 transition-opacity cursor-pointer"
          >
            <AmsLogo size="sm" showText={true} />
          </button>
          <Separator orientation="vertical" className="h-6 hidden md:block" />
          <div className="hidden md:block">
            <p className="text-sm text-muted-foreground">{dateString}</p>
            <p className="text-xs text-muted-foreground">
              오늘도 좋은 하루 되세요
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Separator orientation="vertical" className="h-8 hidden md:block" />
          <div className="flex items-center gap-2 md:gap-3 md:pl-2">
            <div className="text-right hidden md:block">
              <p className="text-sm">{user?.name || "홍길동"}</p>
              <p className="text-xs text-muted-foreground">
                {user?.department || "한영디에스"} · {user?.position || ""}
              </p>
            </div>
            <Avatar className="h-9 w-9 md:h-10 md:w-10 ring-2 ring-gray-100">
              {user?.profileImgUrl && (
                <AvatarImage 
                  src={fileApi.getProfileImageUrl(user.profileImgUrl) || undefined} 
                  alt={user?.name || "프로필"} 
                />
              )}
              <AvatarFallback
                style={{ backgroundColor: "#F0F4FB", color: "#2A4B9B" }}
              >
                {user?.name || "홍길동"}
              </AvatarFallback>
            </Avatar>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Bell className="h-5 w-5" style={{ color: "#6B7280" }} />
            {/* 알림 배지: 미확인 알림 건수 연동 후 notificationCount > 0 일 때만 표시 */}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-gray-100 transition-colors hidden sm:flex cursor-pointer"
            onClick={() => navigate("/settings")}
          >
            <Settings className="h-5 w-5" style={{ color: "#6B7280" }} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowLogoutDialog(true)}
            className="hover:bg-gray-100 transition-colors hidden sm:flex cursor-pointer"
          >
            <LogOut className="h-5 w-5" style={{ color: "#6B7280" }} />
          </Button>
        </div>
      </div>

      {/* 로그아웃 확인 다이얼로그 */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>로그아웃</AlertDialogTitle>
            <AlertDialogDescription>
              로그아웃 하시겠습니까?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoggingOut}>취소</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              disabled={isLoggingOut}
              style={{ backgroundColor: "#2A4B9B" }}
              className="text-white hover:opacity-90"
            >
              {isLoggingOut ? "로그아웃 중..." : "로그아웃"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
};

export default Header;
