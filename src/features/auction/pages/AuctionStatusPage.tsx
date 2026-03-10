import { Clock, Users, Calendar, MapPin } from "lucide-react";
import imgUser2 from "../../../assets/images/userAvatar1.png";
import imgUser3 from "../../../assets/images/userAvatar2.png";
import TopHeader from "../../../components/layout/Header";
import type { Bidder } from "../types";

const mockBidders: Bidder[] = [
  { name: "박직원", time: "14:30", amount: 11500 },
  { name: "김직원", time: "14:20", amount: 12500 },
  { name: "이직원", time: "14:25", amount: 12000 },
  { name: "최직원", time: "14:35", amount: 11300 },
  { name: "정직원", time: "14:40", amount: 11000 },
];

export default function AuctionStatusPage() {
  const topBidder = mockBidders.reduce((prev, current) => 
    current.amount > prev.amount ? current : prev
  );
  const activeBidders = mockBidders.slice(1, 3);
  const inactiveBidders = mockBidders.slice(3);

  return (
    <div className="bg-[#f0efeb] min-h-screen w-full max-w-[360px] mx-auto relative">
      <TopHeader title="경매 현황" showBack={true} showNotification={false} />
      
      <div className="content-stretch flex flex-col gap-[10px] items-center px-[15px] py-[20px] relative w-full">
        {/* Info Card */}
        <div className="bg-white relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start p-[20px] relative w-full">
            <div className="content-stretch flex items-start gap-[8px] relative shrink-0 w-full">
              <Clock className="w-5 h-5 text-[#666666] shrink-0" />
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
                <p className="leading-[20px]">경매 잔여 시간 : 2시간 30분</p>
              </div>
            </div>

            <div className="content-stretch flex items-start gap-[8px] relative shrink-0 w-full">
              <Users className="w-5 h-5 text-[#666666] shrink-0" />
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
                <p className="leading-[20px]">모집 인원 : 2명</p>
              </div>
            </div>

            <div className="content-stretch flex items-start gap-[8px] relative shrink-0 w-full">
              <Calendar className="w-5 h-5 text-[#666666] shrink-0" />
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
                <p className="leading-[20px]">근무 시간 : 2026-03-10 | 18:00 - 22:00</p>
              </div>
            </div>

            <div className="content-stretch flex items-start gap-[8px] relative shrink-0 w-full">
              <MapPin className="w-5 h-5 text-[#666666] shrink-0" />
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
                <p className="leading-[20px]">근무 지점 : 일매이 수완점</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Bidder */}
        <div className="bg-[#fef9e7] relative rounded-[16px] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[20px] relative w-full">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
              <p className="leading-[20px]">주휴수당 미팔생</p>
            </div>
            <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px]">
              <p className="leading-[16px]">이번 날짜 시 주휴수당이 발생하지 않는 직원</p>
            </div>
            <div className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full">
              <div className="content-stretch flex items-center gap-[12px] relative shrink-0">
                <div className="relative rounded-[9999px] shrink-0 size-[32px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUser2} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px]">
                    <p className="leading-[24px]">{topBidder.name}</p>
                  </div>
                  <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px]">
                    <p className="leading-[16px]">{topBidder.time} 입찰</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[20px]">
                <p className="leading-[28px]">{topBidder.amount.toLocaleString()}원</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Bidders */}
        <div className="bg-[#fff4ed] relative rounded-[16px] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[20px] relative w-full">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
              <p className="leading-[20px]">주휴수당 발생 가능</p>
            </div>
            <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px]">
              <p className="leading-[16px]">이번 날짜 시 주휴수당이 발생할 수 있는 직원</p>
            </div>
            
            {activeBidders.map((bidder, index) => (
              <div key={index} className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full">
                <div className="content-stretch flex items-center gap-[12px] relative shrink-0">
                  <div className="relative rounded-[9999px] shrink-0 size-[32px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={index === 0 ? imgUser3 : imgUser2} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px]">
                      <p className="leading-[24px]">{bidder.name}</p>
                    </div>
                    <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px]">
                      <p className="leading-[16px]">{bidder.time} 입찰</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[20px]">
                  <p className="leading-[28px]">{bidder.amount.toLocaleString()}원</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inactive Bidders */}
        <div className="bg-[#f3f4f6] relative rounded-[16px] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start p-[20px] relative w-full">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px]">
              <p className="leading-[20px]">주휴수당 발생 중</p>
            </div>
            <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px]">
              <p className="leading-[16px]">이미 이번 주 주휴수당이 추진중 혹은 확정된 직원</p>
            </div>
            
            {inactiveBidders.map((bidder, index) => (
              <div key={index} className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full">
                <div className="content-stretch flex items-center gap-[12px] relative shrink-0">
                  <div className="relative rounded-[9999px] shrink-0 size-[32px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUser2} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px]">
                      <p className="leading-[24px]">{bidder.name}</p>
                    </div>
                    <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px]">
                      <p className="leading-[16px]">{bidder.time} 입찰</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[20px]">
                  <p className="leading-[28px]">{bidder.amount.toLocaleString()}원</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="content-stretch flex gap-[15px] items-center justify-center relative shrink-0 w-full pt-[20px]">
          <button className="bg-[#e2e8f0] flex-[1_0_0] h-[52px] relative rounded-[12px]">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[18px] text-center">
                <p className="leading-[20px]">취소</p>
              </div>
            </div>
          </button>
          <button className="bg-[#d5f367] flex-[1_0_0] h-[52px] relative rounded-[12px]">
            <div className="flex flex-col items-center justify-center size-full">
              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center">
                <p className="leading-[20px]">경매 낙찰</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
