import { CircleCheckBig } from "lucide-react";
import TopHeader from "../../../components/layout/Header";

export default function AuctionResultsPage() {
  return (
    <div className="bg-[#f0efeb] min-h-screen w-full max-w-[360px] mx-auto relative">
      <TopHeader title="경매 결과" showBack={true} showNotification={false} />
      
      <div className="content-stretch flex flex-col gap-[40px] items-end overflow-clip px-[15px] py-[50px] relative w-full">
        <div className="content-stretch flex gap-[30px] items-start justify-center relative shrink-0 w-full" data-name="Section - SuccessMessage">
          <CircleCheckBig className="w-10 h-10 text-[#3B82F6] shrink-0" />
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Heading 2">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[50px] justify-center leading-[25px] not-italic relative shrink-0 text-[#0f172a] text-[20px] text-center w-[170px]">
              <p className="mb-0">경매가 성공적으로</p>
              <p>낙찰되었습니다.</p>
            </div>
          </div>
        </div>

        {/* Winner Cards */}
        {[1, 2].map((index) => (
          <div key={index} className="bg-white relative rounded-[16px] shrink-0 w-full">
            <div className="flex flex-col items-center size-full">
              <div className="content-stretch flex flex-col gap-[16px] items-center p-[15px] relative w-full">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0">
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[62.23px]">
                      <p className="leading-[32px]">김직원</p>
                    </div>
                  </div>
                  <div className="bg-[#dae2ec] content-stretch flex flex-col items-start px-[16px] py-[6px] relative rounded-[9999px] shrink-0">
                    <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[15px] w-[64px]">
                      <p className="leading-[20px]">12,500원</p>
                    </div>
                  </div>
                </div>
                
                <div className="content-stretch flex flex-col gap-[16px] items-start pt-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
                  <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-[57.72px]">
                          <p className="leading-[16px]">날짜 및 시간</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[202px]">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[15px] w-[202px]">
                          <p className="leading-[20px]">2026-03-10 | 18:00 - 22:00</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[119px]">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-[44.42px]">
                          <p className="leading-[16px]">근무 지점</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[105px]">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[15px] w-[112px]">
                          <p className="leading-[20px]">부산갈매기 수완점</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
          <button className="bg-[#d5f367] content-stretch flex flex-col items-center justify-center py-[16px] relative rounded-[15px] shrink-0 w-full">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black text-center w-[136px]">
              <p className="leading-[24px]">확인</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
