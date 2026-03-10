export type TabType = "ongoing" | "finished";

export type AuctionStatus = "ongoing" | "finished-pending" | "finished-complete";

export type AuctionBidder = {
  name: string;
  amount: number;
};

export type Auction = {
  id: string;
  date: string;
  dateDisplay: string;
  time: string;
  duration: string;
  peopleCount: number;
  minPrice: number;
  maxPrice: number;
  status: AuctionStatus;
  timeRemaining?: string;
  bidders?: AuctionBidder[];
  createdDate: string;
};

export type Bidder = {
  name: string;
  time: string;
  amount: number;
};
