import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, Bell, Plus } from "lucide-react";
import imgUser2 from "../../../assets/images/userAvatar1.png";
import imgUser3 from "../../../assets/images/userAvatar2.png";
import BottomNav from "../../../components/layout/BottomNav";
import { AUCTION_ROUTES } from "../../../constants/routes";
import type { Auction, TabType } from "../types";

const mockAuctions: Auction[] = [
  {
    id: "1",
    date: "2026-03-10",
    dateDisplay: "2026년 03월 10일",
    time: "10:00 ~ 14:00",
    duration: "4시간",
    peopleCount: 2,
    minPrice: 10320,
    maxPrice: 12500,
    status: "ongoing",
    timeRemaining: "02:45:10 남음",
    createdDate: "2026-03-14",
  },
  {
    id: "2",
    date: "2026-03-10",
    dateDisplay: "2026년 03월 10일",
    time: "10:00 ~ 14:00",
    duration: "4시간",
    peopleCount: 2,
    minPrice: 10320,
    maxPrice: 12500,
    status: "finished-pending",
    bidders: [
      { name: "박재서", amount: 13200 },
      { name: "박재서", amount: 13200 },
    ],
    createdDate: "2026-03-14",
  },
  {
    id: "3",
    date: "2026-03-10",
    dateDisplay: "2026년 03월 10일",
    time: "10:00 ~ 14:00",
    duration: "4시간",
    peopleCount: 2,
    minPrice: 10320,
    maxPrice: 12500,
    status: "finished-complete",
    bidders: [
      { name: "박재서", amount: 13200 },
      { name: "박재서", amount: 13200 },
      { name: "박재서", amount: 13200 },
      { name: "박재서", amount: 13200 },
    ],
    createdDate: "2026-03-14",
  },
];

export default function AuctionManagementPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("ongoing");

  const ongoingAuctions = mockAuctions.filter((a) => a.status === "ongoing");
  const finishedAuctions = mockAuctions.filter((a) => a.status.startsWith("finished"));

  const ongoingCount = ongoingAuctions.length;
  const finishedCount = finishedAuctions.length;

  const displayAuctions = activeTab === "ongoing" ? ongoingAuctions : finishedAuctions;

  return (
    <div className="bg-[#f0efeb] min-h-screen w-full max-w-[360px] mx-auto relative flex flex-col">
      {/* Header */}
      <div className="content-stretch flex h-[70px] items-center justify-center px-[15px] py-[20px] w-full">
        <div className="content-stretch flex flex-[1_0_0] gap-[9.251px] items-center min-h-px min-w-px relative">
          <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[25px] text-black whitespace-nowrap">
            <p className="leading-[25.822px]">부산갈매기 수완점</p>
          </div>
          <ChevronDown className="w-4 h-4 text-black" />
        </div>
        <div className="relative">
          <Bell className="w-6 h-6 text-black" />
          <span className="absolute -top-1 -right-1 w-[10px] h-[10px] bg-[#EF4444] rounded-full border-[1.5px] border-[#F0EFEB]" />
        </div>
      </div>

      {/* Content */}
      <div className="content-stretch flex flex-col gap-[15px] items-start overflow-auto flex-1 pb-[93px]">
        {/* Summary Card */}
        <div className="h-[155px] relative shrink-0 w-full">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[15px] relative size-full">
              <div className="bg-black flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]">
                <div className="content-stretch flex flex-col gap-[4px] items-start p-[20px] relative w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-full">
                      <p className="leading-[28px]">경매 관리</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between pt-[20px] relative shrink-0 w-full">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[34.13px]">
                          <p className="leading-[16px]">진행 중</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#d5f367] text-[24px] text-center w-[14.66px]">
                          <p className="leading-[32px]">{ongoingCount}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#1e293b] h-[32px] shrink-0 w-px" />
                    <div className="bg-[#1e293b] h-[32px] shrink-0 w-px" />
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative">
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[20.75px]">
                          <p className="leading-[16px]">완료</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#e4d7fc] text-[24px] text-center w-[15.78px]">
                          <p className="leading-[32px]">{finishedCount}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start px-[15px] relative w-full">
            <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full">
              <button
                onClick={() => setActiveTab("ongoing")}
                className={`flex-[1_0_0] min-h-px min-w-px relative rounded-[9999px] ${
                  activeTab === "ongoing" ? "bg-[#d5f367]" : "bg-white"
                }`}
              >
                <div className="flex flex-col items-center justify-center size-full">
                  <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[12px] relative w-full">
                    <div
                      className={`flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] ${
                        activeTab === "ongoing" ? "text-black" : "text-[#0f172a]"
                      } text-center whitespace-nowrap`}
                    >
                      <p className="leading-[20px]">진행 중</p>
                    </div>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("finished")}
                className={`flex-[1_0_0] min-h-px min-w-px relative rounded-[9999px] ${
                  activeTab === "finished" ? "bg-[#d5f367]" : "bg-white"
                }`}
              >
                <div className="flex flex-col items-center justify-center size-full">
                  <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[12px] relative w-full">
                    <div
                      className={`flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] ${
                        activeTab === "finished" ? "text-black" : "text-[#0f172a]"
                      } text-center whitespace-nowrap`}
                    >
                      <p className="leading-[20px]">종료</p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Auction Cards */}
        {displayAuctions.map((auction) => (
          <div key={auction.id} className="relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start px-[15px] relative w-full">
              <div className="bg-white relative rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[16px] items-start p-[20px] relative w-full">
                  {/* Top Row */}
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                    <div
                      className={`content-stretch flex flex-col items-center justify-center px-[10px] py-[4px] relative rounded-[6px] shrink-0 ${
                        auction.status === "ongoing"
                          ? "bg-[#fff2e6]"
                          : auction.status === "finished-pending"
                          ? "bg-[#fff2e6]"
                          : "bg-[rgba(59,130,246,0.2)]"
                      }`}
                    >
                      <div
                        className={`flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 ${
                          auction.status === "ongoing"
                            ? "text-[#dd7a36] text-[12px]"
                            : auction.status === "finished-pending"
                            ? "text-[#f6723f] text-[11px]"
                            : "text-[#3b82f6] text-[11px]"
                        } whitespace-nowrap`}
                      >
                        <p className="leading-[16.5px]">
                          {auction.status === "ongoing"
                            ? auction.timeRemaining
                            : auction.status === "finished-pending"
                            ? "낙찰 미완료"
                            : "낙찰 완료"}
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-right whitespace-nowrap">
                        <p className="leading-[16px]">{auction.createdDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Info & Avatars */}
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[210px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className={`flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] ${auction.status === "ongoing" ? "text-[20px]" : "text-[18px]"} whitespace-nowrap`}>
                          <p className="leading-[28px]">{auction.dateDisplay} ({auction.peopleCount}명)</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className={`flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] ${auction.status === "ongoing" ? "text-[15px]" : "text-[14px]"} whitespace-nowrap`}>
                          <p className="leading-[20px]">{auction.time} ({auction.duration})</p>
                        </div>
                      </div>
                    </div>
                    {auction.status === "ongoing" && (
                      <div className="content-stretch flex items-start pr-[12px] relative shrink-0">
                        <div className="content-stretch flex flex-col items-start mr-[-12px] relative shrink-0 size-[32px]">
                          <div className="relative rounded-[9999px] shrink-0 size-[32px]">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUser2} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start mr-[-12px] relative shrink-0 size-[32px]">
                          <div className="relative rounded-[9999px] shrink-0 size-[32px]">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUser3} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Price Section */}
                  <div className="bg-[#f8fafc] relative rounded-[12px] shrink-0 w-full">
                    <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[63px]">
                            <p className="leading-[16px]">하한가</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[15px] w-[64px]">
                            <p className="leading-[20px]">{auction.minPrice.toLocaleString()}원</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[54.63px]">
                            <p className="leading-[16px]">상한가</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#3b82f6] text-[15px] w-[63px]">
                            <p className="leading-[20px]">{auction.maxPrice.toLocaleString()}원</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bidders List */}
                  {auction.bidders && auction.bidders.length > 0 && (
                    <div className="bg-[#f8fafc] relative rounded-[12px] shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[8px] items-start pb-[15px] pt-[16px] px-[16px] relative w-full">
                        {auction.bidders.map((bidder, index) => (
                          <div key={index} className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                            <div className="content-stretch flex flex-col items-start relative shrink-0">
                              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[54.63px]">
                                <p className="leading-[16px]">{bidder.name}</p>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0">
                              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#3b82f6] text-[14px] w-[58.38px]">
                                <p className="leading-[20px]">{bidder.amount.toLocaleString()}원</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Main Button */}
                  <button
                    onClick={() => navigate(AUCTION_ROUTES.status)}
                    className="bg-[#d5f367] content-stretch flex h-[45px] items-center justify-center py-[16px] relative rounded-[10px] shrink-0 w-full"
                  >
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[15px] text-center w-[88px]">
                      <p className="leading-[20px]">입찰 현황 보기</p>
                    </div>
                  </button>

                  {/* Secondary Buttons */}
                  {auction.status === "ongoing" && (
                    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full">
                      <button className="bg-[#f1f5f9] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px py-[12px] relative rounded-[10px]">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] text-center w-[20.75px]">
                          <p className="leading-[16px]">수정</p>
                        </div>
                      </button>
                      <button className="bg-[#f1f5f9] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px py-[12px] relative rounded-[10px]">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] text-center w-[20.75px]">
                          <p className="leading-[16px]">중지</p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add Auction Button */}
        {activeTab === "ongoing" && (
          <div className="relative shrink-0 w-full">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="content-stretch flex flex-col items-center justify-center px-[20px] relative w-full">
                <button
                  onClick={() => navigate(AUCTION_ROUTES.create)}
                  className="bg-[#d5f367] h-[55px] relative rounded-[15px] shrink-0 w-full"
                >
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
                      <Plus className="w-6 h-6 text-[#0f172a]" />
                      <div className="content-stretch flex flex-col items-center relative shrink-0">
                        <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center whitespace-nowrap">
                          <p className="leading-[20px]">경매 등록</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[360px] mx-auto">
        <BottomNav activeTab="schedule" />
      </div>
    </div>
  );
}
