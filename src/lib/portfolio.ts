import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const CATEGORIES = ["Logo Designs", "Posters & Flyers", "Banners", "Business Branding", "Social Media Designs", "Video Editing"] as const;

export type PortfolioItem = {
  id: string; title: string; category: string; description: string | null; image_url: string; sort_order: number; created_at: string;
};

export const portfolioQueryOptions = () => queryOptions({
  queryKey: ["portfolio"],
  queryFn: async (): Promise<PortfolioItem[]> => {
    try {
      const { data, error } = await supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      if (error) return [];
      return (data ?? []) as PortfolioItem[];
    } catch { return []; }
  },
});
