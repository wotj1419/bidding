import { createBrowserRouter } from "react-router";
import { AUCTION_ROUTES } from "../constants/routes";
import {
  AuctionManagementPage,
  AuctionResultsPage,
  AuctionStatusPage,
  EditAuctionPage,
  NewAuctionPage,
} from "../features/auction";

export const router = createBrowserRouter([
  {
    path: AUCTION_ROUTES.management,
    Component: AuctionManagementPage,
  },
  {
    path: AUCTION_ROUTES.results,
    Component: AuctionResultsPage,
  },
  {
    path: AUCTION_ROUTES.status,
    Component: AuctionStatusPage,
  },
  {
    path: AUCTION_ROUTES.create,
    Component: NewAuctionPage,
  },
  {
    path: AUCTION_ROUTES.edit,
    Component: EditAuctionPage,
  },
]);
