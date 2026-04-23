import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
} from 'lucide-react';
import { Separator } from '@components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@components/ui/tooltip';

const SIDEBAR_COLOR = '#2A4B9B';

/** 툴팁이 뜨기까지 대기 시간(ms). 0이면 호버 즉시 표시 */
const TOOLTIP_DELAY_MS = 0;

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const getMenuId = (path: string) => {
    if (path === '/') return 'home';
    if (path.startsWith('/mail')) return 'mail';
    if (path.startsWith('/schedule')) return 'calendar';
    if (path.startsWith('/approval')) return 'approval';
    if (path.startsWith('/board')) return 'board';
    if (path.startsWith('/attendance')) return 'attendance';
    if (path.startsWith('/contacts')) return 'contacts';
    if (path.startsWith('/hr')) return 'company';
    if (path.startsWith('/settings')) return 'my-info';
    return 'home';
  };

  const selectedMenu = getMenuId(location.pathname);

  const menuItems = [
    { id: 'home', icon: Home, label: 'HOME', path: '/' },
  ];

  const mainMenuItems: any[] = [];

  const bottomMenuItems: any[] = [];

  return (
    <TooltipProvider delayDuration={TOOLTIP_DELAY_MS} skipDelayDuration={0}>
      <aside
        className="hidden lg:flex w-16 border-r border-gray-100 h-full flex-col items-center py-4 gap-2 transition-colors duration-300"
        style={{ backgroundColor: SIDEBAR_COLOR }}
      >
        {menuItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <button
                onClick={() => navigate(item.path)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  selectedMenu === item.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <item.icon
                  className="h-5 w-5"
                  style={{
                    color: selectedMenu === item.id ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
                  }}
                />
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              sideOffset={8}
              className="bg-white text-gray-800 border border-gray-200 shadow-md [&>span]:!bg-white [&>span]:!fill-gray-200"
            >
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}

        <Separator className="w-8 my-2" />

        {mainMenuItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <button
                onClick={() => navigate(item.path)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors cursor-pointer relative ${
                  selectedMenu === item.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <item.icon
                  className="h-5 w-5"
                  style={{
                    color: selectedMenu === item.id ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
                  }}
                />
                {item.badge != null && item.badge > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white"
                    style={{ backgroundColor: '#1FC5A8' }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              sideOffset={8}
              className="bg-white text-gray-800 border border-gray-200 shadow-md [&>span]:!bg-white [&>span]:!fill-gray-200"
            >
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}

        <Separator className="w-8 my-2" />

        {bottomMenuItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <button
                onClick={() => navigate(item.path)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  selectedMenu === item.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <item.icon
                  className="h-5 w-5"
                  style={{
                    color: selectedMenu === item.id ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
                  }}
                />
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              sideOffset={8}
              className="bg-white text-gray-800 border border-gray-200 shadow-md [&>span]:!bg-white [&>span]:!fill-gray-200"
            >
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}
      </aside>
    </TooltipProvider>
  );
}

