import { useNavigate } from "react-router";
import { ChevronLeft, Bell } from "lucide-react";

export default function Header({
  title,
  showBack = false,
  showNotification = true
}: {
  title: string;
  showBack?: boolean;
  showNotification?: boolean;
}) {
  const navigate = useNavigate();

  return (
    <div className="backdrop-blur-[6px] bg-white h-[70px] w-full">
      <div className="flex flex-row items-center justify-center size-full px-[15px] py-[20px] relative">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="absolute left-[15px] top-1/2 -translate-y-1/2"
          >
            <ChevronLeft className="w-6 h-6 text-[#0f172a]" />
          </button>
        )}

        <div className="content-stretch flex items-center justify-center relative">
          <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-center min-h-px min-w-px relative">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] tracking-[-0.6px] whitespace-nowrap">
              <p className="leading-[32px]">{title}</p>
            </div>
          </div>
        </div>

        {showNotification && !showBack && (
          <div className="absolute right-[15px] top-1/2 -translate-y-1/2 relative" data-name="Button - Notification Bell">
            <Bell className="w-6 h-6 text-[#0f172a]" />
            <span className="absolute -top-1 -right-1 w-[10px] h-[10px] bg-[#EF4444] rounded-full border-[1.5px] border-[#F0EFEB]" />
          </div>
        )}
      </div>
    </div>
  );
}
