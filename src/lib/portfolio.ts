import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const CATEGORIES = ["Logo Designs", "Posters & Flyers", "Banners", "Business Branding", "Social Media Designs", "Video Editing"] as const;

export type PortfolioItem = { id: string; title: string; category: string; description: string | null; image_url: string; sort_order: number; created_at: string };

// Portfolio images are Lovable assets; relative /__l5e/ paths only resolve on
// the Lovable host, not on felixcreativeshub.co.ke or Netlify.
const ASSET_HOST = "https://id-preview--e2e2b20e-2378-4489-b07d-eb82d7b621dc.lovable.app";
const abs = (url: string) => (url.startsWith("/") ? ASSET_HOST + url : url);

// Real rows exported from Lovable Cloud portfolio_items (2026-12-21). Used as
// a fallback when the Supabase query errors or returns no rows on static
// hosting, so the portfolio never renders empty.
const FALLBACK: PortfolioItem[] = [
  { id: "44500d00-9b5a-4ca6-a5a3-c22d9ad11f25", title: "Felix Creative Hub Official Welcome Poster", category: "Posters & Flyers", description: "Signature brand welcome flyer presenting the full range of Felix Creative Hub services, with direct contact 0741 447 740.", image_url: abs("/__l5e/assets-v1/0155eb50-8c91-4429-8cfd-abf54539b9ef/poster-welcome.jpg"), sort_order: 1, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "cae08f72-1683-4d61-a3bb-bf131dfcb6d5", title: "FCH Signature Logo", category: "Logo Designs", description: "Golden metallic monogram logo crafted for the Felix Creative Hub brand identity.", image_url: abs("/__l5e/assets-v1/3cc7a0f9-37ed-4e0a-9a42-62aaac0b31b8/logo-fch-gold.jpg"), sort_order: 2, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "231a2576-b4e8-4c54-9fe5-9bf2774a92b8", title: "Sport Fashion 50% Off Sale Poster", category: "Posters & Flyers", description: "Bold sneaker promo with high-contrast sports styling and a 50% off campaign offer.", image_url: abs("/__l5e/assets-v1/720045f3-5821-4bfa-9534-2e082390eaaa/poster-sport-fashion.jpg"), sort_order: 3, created_at: "2026-11-02T06:56:31.137354+00:00" },
  { id: "5b89911e-62cf-4e7e-90c1-b425c51b6b24", title: "Denimar Shoe Collection Poster", category: "Posters & Flyers", description: "Premium product showcase poster for the Denimar shoe collection with a Ksh 999 per metre banner offer.", image_url: abs("/__l5e/assets-v1/c98634aa-0799-42d5-ae21-d6a6f1ada086/poster-denimar.jpg"), sort_order: 4, created_at: "2026-11-02T06:56:31.137354+00:00" },
  { id: "2ae6ec7b-d155-49e3-948c-0d45a509005a", title: "Delicious Coffee Special Offer Flyer", category: "Social Media Designs", description: "Square social media promo with a 50% discount callout and a direct order contact line.", image_url: abs("/__l5e/assets-v1/d0e229f4-3587-42fb-9f79-3d1a717ac460/flyer-coffee-offer.jpg"), sort_order: 5, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "5cfe4b1a-ae7e-4dba-867d-f9bf59354672", title: "Sport Fashion Banner & Sticker Campaign", category: "Banners", description: "Campaign creative advertising custom banners and stickers from Felix Creative Hub.", image_url: abs("/__l5e/assets-v1/2ce34aaf-3fcc-4622-9b82-c20271b22916/banner-sport-sticker.jpg"), sort_order: 6, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "7f680a94-5907-4486-acc5-5f951e0c70a0", title: "Velara Corporate Identity", category: "Business Branding", description: "Complete stationery system — cards, letterhead and envelope with a confident royal blue signature.", image_url: abs("/__l5e/assets-v1/c9157930-8874-40ee-bf4e-903b756ca6d5/work-branding.jpg"), sort_order: 7, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "807514b1-a5bc-44e6-a036-d668372c6073", title: "A Greater Tomorrow — Film Edit", category: "Video Editing", description: "Cinematic promo cut with color grading, sound design and title work from raw footage to final render.", image_url: abs("/__l5e/assets-v1/f08d357d-6711-4464-b702-c97d810f8667/work-video.jpg"), sort_order: 8, created_at: "2026-10-30T11:10:27.093963+00:00" },
  { id: "fd445314-932b-4b28-bce5-316452618b70", title: "Freshpoint Butchery Banner", category: "Banners", description: "A bold Freshpoint Butchery banner showcasing fresh meat selections in a bright, high-impact layout.", image_url: abs("/__l5e/assets-v1/c7003d52-d07b-46a7-b7d4-4d85ee3817f1/freshpoint-meat-banner.png"), sort_order: 9, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "da8d5525-8b7a-4627-b09d-7b67ba59e3ec", title: "Tonoko International Enterprise Logo", category: "Logo Designs", description: "A blue-and-orange corporate logo with a globe motif for Tonoko International Enterprise Ltd.", image_url: abs("/__l5e/assets-v1/78306a7d-756c-45bd-8b68-9953401cda51/tonoko-international-logo.png"), sort_order: 10, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "993bcd92-151c-4b74-be40-d98f708e383b", title: "Crown Cutz Hair Style Banner", category: "Banners", description: "A grooming and salon promotion for Crown Cutz, featuring service details and haircut inspiration.", image_url: abs("/__l5e/assets-v1/cc9b8ef0-76bb-472f-adf2-c031b125b9e6/crown-cutz-hair-style.png"), sort_order: 11, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "ed9bb088-538d-4a13-9ccc-9725f2df2dd4", title: "Felix Lumbi Business Card & Contact Sheet", category: "Business Branding", description: "A two-piece business card and contact design for Felix Creative Hub, with creative and digital service details.", image_url: abs("/__l5e/assets-v1/22465d42-1a80-46d5-85c5-0a2d92f117b4/felix-lumbi-business-card.png"), sort_order: 12, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "5ff4cbbe-3ee1-4440-89fa-6bddc152cf7b", title: "Delicious Food Restaurant Promotion", category: "Social Media Designs", description: "A restaurant promotion featuring meal photography, ordering options and Nairobi contact details.", image_url: abs("/__l5e/assets-v1/dc02356f-39bb-4a73-8a6b-6b5ef7aca8c0/delicious-food-promo.png"), sort_order: 13, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "56120d66-e37c-406e-8307-cb7339c85068", title: "Smart Parlour Salon Poster", category: "Posters & Flyers", description: "A detailed salon and barbershop service poster for Smart Parlour, with booking information.", image_url: abs("/__l5e/assets-v1/5e664671-4973-464e-a7ee-f219116352ae/smart-parlour-poster.png"), sort_order: 14, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "c98a6849-ec55-4d22-a2d1-9c40a92361da", title: "Smart Cereals Shop Banner", category: "Banners", description: "A colorful Smart Cereals banner promoting fresh grains and the shop’s product selection.", image_url: abs("/__l5e/assets-v1/de5b8b80-f428-4aa1-8f44-637e6c6e994d/smart-cereals-banner.png"), sort_order: 15, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "92a7682c-832b-471d-aaf0-c7e2df4c6bcc", title: "Christmond Investment Agency Poster", category: "Posters & Flyers", description: "A high-visibility agency poster featuring Safaricom, M-Pesa and banking services with contact information.", image_url: abs("/__l5e/assets-v1/9e546342-8515-4d9b-89ea-f0710562eae4/christmond-investment-banner.png"), sort_order: 16, created_at: "2026-12-07T07:02:42.335009+00:00" },
  { id: "784de22c-c727-46d6-923a-6d7b216e4817", title: "Bite Hub Hotel Food Promotion", category: "Social Media Designs", description: "A food promotion for Bite Hub Hotel with menu highlights and delivery information.", image_url: abs("/__l5e/assets-v1/edcff8a0-370f-4615-8358-e239a21df924/bite-hub-hotel-promo.png"), sort_order: 17, created_at: "2026-12-07T07:02:42.335009+00:00" },
];

export const portfolioQueryOptions = queryOptions({
  queryKey: ["portfolio"],
  queryFn: async (): Promise<PortfolioItem[]> => {
    try {
      const { data, error } = await supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      if (error || !data || data.length === 0) return FALLBACK;
      return (data as PortfolioItem[]).map((item) => ({ ...item, image_url: abs(item.image_url) }));
    } catch { return FALLBACK; }
  },
});
