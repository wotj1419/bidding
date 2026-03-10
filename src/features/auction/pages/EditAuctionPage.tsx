import NewAuctionPage from "./NewAuctionPage";

// For now, Edit page uses the same component as New page
// In a real app, this would load existing auction data
export default function EditAuctionPage() {
  return <NewAuctionPage />;
}
