import { supabase } from "@/integrations/supabase/client";

export type Category = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  sort_order: number;
};

export type Variant = { id: string; size: string; stock: number };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category_id: string | null;
  short_description: string | null;
  description: string | null;
  material: string | null;
  color: string | null;
  price_fcfa: number;
  compare_at_fcfa: number | null;
  images: string[];
  is_new: boolean;
  is_featured: boolean;
  is_unique_piece: boolean;
  is_active: boolean;
  sort_order: number;
  category?: Category | null;
  variants?: Variant[];
};

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

export async function fetchProducts(opts?: {
  categorySlug?: string;
  featured?: boolean;
  uniqueOnly?: boolean;
  limit?: number;
}): Promise<Product[]> {
  let query = supabase
    .from("products")
    .select("*, category:categories(*), variants:product_variants(*)")
    .eq("is_active", true)
    .order("sort_order");

  if (opts?.featured) query = query.eq("is_featured", true);
  if (opts?.uniqueOnly) query = query.eq("is_unique_piece", true);
  if (opts?.limit) query = query.limit(opts.limit);

  const { data, error } = await query;
  if (error) throw error;

  let list = (data as unknown as Product[]) ?? [];
  if (opts?.categorySlug) {
    list = list.filter((p) => p.category?.slug === opts.categorySlug);
  }
  return list;
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*), variants:product_variants(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return (data as unknown as Product) ?? null;
}

export function productQueryOptions(slug: string) {
  return {
    queryKey: ["product", slug],
    queryFn: () => fetchProductBySlug(slug),
  };
}
