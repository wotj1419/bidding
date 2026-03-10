import { Home, CalendarDays, Users, Receipt, Store } from "lucide-react";

const tabs = [
  { key: "home", label: "홈", Icon: Home },
  { key: "schedule", label: "스케줄", Icon: CalendarDays },
  { key: "staff", label: "직원", Icon: Users },
  { key: "salary", label: "급여", Icon: Receipt },
  { key: "store", label: "매장", Icon: Store },
];

export default function BottomNav({ activeTab = "schedule" }: { activeTab?: string }) {
  return (
    <div className="bg-white h-[73px] w-full rounded-tl-[15px] rounded-tr-[15px]" data-name="Bottom Navigation">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.578px] inset-0 pointer-events-none rounded-tl-[15px] rounded-tr-[15px] shadow-[0px_9.829px_22.896px_0px_rgba(0,0,0,0.25)]" />
      <div className="content-stretch flex flex-col items-start pb-[13.876px] pt-[12.578px] px-[17.345px] relative size-full">
        <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
            {tabs.map(({ key, label, Icon }) => {
              const isActive = activeTab === key;
              return (
                <div key={key} className="content-stretch flex flex-col gap-[2.891px] items-center relative shrink-0" data-name="Link">
                  <div
                    className="content-stretch flex h-[31.222px] items-center justify-center relative rounded-[11321.541px] shrink-0 w-[54.349px]"
                    data-name="Background"
                    style={{
                      background: isActive
                        ? "linear-gradient(90deg, rgb(213, 243, 104) 0%, rgb(213, 243, 104) 100%)"
                        : "white",
                    }}
                  >
                    <Icon
                      className="w-[22px] h-[22px]"
                      color={isActive ? "#0f172a" : "#94A3B8"}
                      strokeWidth={1.8}
                    />
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div
                      className={`flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] whitespace-nowrap ${
                        isActive ? "text-black" : "text-[#94a3b8]"
                      }`}
                    >
                      <p className="leading-[16.984px]">{label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
