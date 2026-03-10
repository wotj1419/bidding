import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar } from "lucide-react";
import BottomNav from "../../../components/layout/BottomNav";
import TopHeader from "../../../components/layout/Header";
import { AUCTION_ROUTES } from "../../../constants/routes";

export default function NewAuctionPage() {
  const navigate = useNavigate();
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <div className="bg-[#f0efeb] min-h-screen w-full max-w-[360px] mx-auto relative flex flex-col">
      <TopHeader title="새 경매 등록" showBack={true} showNotification={false} />

      <div className="content-stretch flex flex-col gap-[16px] items-center overflow-auto py-[20px] flex-1 pb-[93px]">
        {/* Section 1 - Work Info */}
        <div className="relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start px-[15px] relative w-full">
            <div className="bg-white relative rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[16px] items-start pb-[30px] pt-[20px] px-[20px] relative w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[18px] w-full">
                    <p className="leading-[28px]">근무 정보</p>
                  </div>
                </div>
                
                <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
                  {/* Date and Count */}
                  <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                          <p className="leading-[20px]">근무 날짜</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <button
                          onClick={() => setShowDatePicker(true)}
                          className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full"
                        >
                          <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                            <div className="content-stretch flex items-start justify-center px-[16px] py-[12px] relative w-full">
                              <div className="content-stretch flex flex-col items-start overflow-clip relative flex-[1_0_0] min-h-px min-w-px">
                                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full text-left">
                                  <p className="leading-[20px]">2026. 03. 10</p>
                                </div>
                              </div>
                              <div className="absolute bottom-0 content-stretch flex items-center right-[16px] top-0">
                                <Calendar className="w-5 h-5 text-[#666666]" />
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-full items-start min-h-px min-w-px relative">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                            <p className="leading-[20px]">필요 인원</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                            <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                              <div className="content-stretch flex items-start justify-center pl-[16px] pr-[40px] py-[12px] relative w-full">
                                <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
                                  <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px relative">
                                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
                                      <input
                                        type="number"
                                        defaultValue="1"
                                        className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black w-full bg-transparent border-none outline-none"
                                        style={{ lineHeight: "20px" }}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bottom-0 content-stretch flex items-center top-0 right-[15.67px]">
                            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[12.11px]">
                              <p className="leading-[20px]">명</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Start/End Time */}
                  <div className="content-stretch flex gap-[12px] h-[70px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative self-stretch">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                          <p className="leading-[20px]">시작 시간</p>
                        </div>
                      </div>
                      <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                        <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex items-start justify-center px-[16px] py-[12px] relative w-full">
                            <div className="content-stretch flex flex-col items-start overflow-clip relative flex-[1_0_0] min-h-px min-w-px">
                              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full">
                                <p className="leading-[20px]">오전 09:00</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative self-stretch">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                          <p className="leading-[20px]">종료 시간</p>
                        </div>
                      </div>
                      <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                        <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex items-start justify-center px-[16px] py-[12px] relative w-full">
                            <div className="content-stretch flex flex-col items-start overflow-clip relative flex-[1_0_0] min-h-px min-w-px">
                              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full">
                                <p className="leading-[20px]">오후 06:00</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 - Auction Settings */}
        <div className="relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start px-[15px] relative w-full">
            <div className="bg-white relative rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
              <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col gap-[16px] items-center justify-center pb-[30px] pt-[20px] px-[20px] relative w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[18px] w-full">
                      <p className="leading-[28px]">경매 설정</p>
                    </div>
                  </div>
                  
                  <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                    {/* Min/Max Price */}
                    <div className="content-stretch flex gap-[12px] h-[89px] items-start justify-center relative shrink-0 w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative self-stretch">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                            <p className="leading-[20px]">시급 하한가</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                            <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                              <div className="content-stretch flex items-start justify-center px-[16px] py-[12px] relative w-full">
                                <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
                                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
                                      <input
                                        type="text"
                                        defaultValue="10,320"
                                        className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full bg-transparent border-none outline-none"
                                        style={{ lineHeight: "20px" }}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bottom-0 content-stretch flex items-center top-0 right-[16px]">
                            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[12.11px]">
                              <p className="leading-[20px]">원</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-h-px min-w-px relative self-stretch">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] w-full">
                            <p className="leading-[20px]">시급 상한가</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                            <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                              <div className="content-stretch flex items-start justify-center px-[16px] py-[12px] relative w-full">
                                <div className="content-stretch flex flex-col items-start overflow-clip relative flex-[1_0_0] min-h-px min-w-px">
                                  <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full">
                                    <p className="leading-[20px]">12,384</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bottom-0 content-stretch flex items-center top-0 right-[16px]">
                            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[12.11px]">
                              <p className="leading-[20px]">원</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#3b82f6] text-[10px] w-full">
                            <p className="leading-[12.5px]">기본 시급의 1.2배 자동 계산</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Auction Deadline */}
                    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[6px] h-[90px] items-start relative shrink-0 w-[290px]">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
                            <p className="leading-[20px]">경매 마감</p>
                          </div>
                        </div>
                        <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0 w-full">
                          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                            <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative w-full">
                              <div className="content-stretch flex flex-[1_0_0] flex-col items-end min-h-px min-w-px overflow-clip relative">
                                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black w-full">
                                  <p className="leading-[20px] whitespace-pre-wrap">{`2026. 03. 09  오후 06:00`}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col h-[90px] items-start relative shrink-0 w-px">
                        <div className="h-[20px] shrink-0 w-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="relative shrink-0 w-full">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[15px] relative w-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[15px] items-end justify-center min-h-px min-w-px relative">
                <button
                  onClick={() => navigate(-1)}
                  className="bg-[#e2e8f0] flex-[1_0_0] h-[52px] min-h-px min-w-px relative rounded-[12px]"
                >
                  <div className="flex flex-col items-center justify-center size-full">
                    <div className="content-stretch flex flex-col items-center justify-center px-[72.5px] py-[16px] relative size-full">
                      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[18px] text-center whitespace-nowrap">
                        <p className="leading-[20px]">취소</p>
                      </div>
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => navigate(AUCTION_ROUTES.management)}
                  className="bg-[#d5f367] flex-[1_0_0] h-[52px] min-h-px min-w-px relative rounded-[12px]"
                >
                  <div className="flex flex-col items-center justify-center size-full">
                    <div className="content-stretch flex flex-col items-center justify-center pl-[40.59px] pr-[40.61px] py-[16px] relative size-full">
                      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center w-[91.8px]">
                        <p className="leading-[20px]">경매 등록</p>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[360px] mx-auto">
        <BottomNav activeTab="schedule" />
      </div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.4)] z-50 flex items-end justify-center"
          onClick={() => setShowDatePicker(false)}
        >
          <div
            className="bg-[#f0efeb] max-w-[448px] w-full rounded-t-[20px] shadow-[0px_-4px_20px_0px_rgba(0,0,0,0.1)] p-[20px] mb-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full pb-4">
              <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[20px] text-center whitespace-nowrap">
                <p className="leading-[28px]">날짜 선택</p>
              </div>
            </div>
            <div className="flex justify-center pt-4">
              <button
                onClick={() => setShowDatePicker(false)}
                className="bg-[#d5f367] w-full rounded-[16px] py-4"
              >
                <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center">
                  <p className="leading-[28px]">확인</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
