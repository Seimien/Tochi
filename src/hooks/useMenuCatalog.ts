import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { categories as fallbackCategories, menuItems as fallbackItems } from '../data/menu';
import type { CategoryId, FoodItem, MenuCategory, MenuTag } from '../types/menu';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type CategoryRow = { id: string; slug: string; name: string; description: string; position: number };
type VariantRow = { id: string; name: string; price_rwf: number; available: boolean };
type ItemRow = {
  id: string; menu_code: string; name: string; description: string; image_path: string | null;
  base_price_rwf: number | null; available: boolean; published: boolean;
  category: CategoryRow | null; subcategory: { name: string } | null; variants: VariantRow[] | null;
  tag_links: { tag: { name: MenuTag } | null }[] | null;
};

async function loadCatalog(): Promise<{ categories: MenuCategory[]; items: FoodItem[] }> {
  if (!supabase) return { categories: fallbackCategories, items: fallbackItems };
  const [categoryResult, itemResult] = await Promise.all([
    supabase.from('categories').select('id,slug,name,description,position').eq('enabled', true).order('position'),
    supabase.from('menu_items').select('id,menu_code,name,description,image_path,base_price_rwf,available,published,category:categories(id,slug,name,description,position),subcategory:subcategories(name),variants:menu_variants(id,name,price_rwf,available),tag_links:menu_item_tags(tag:tags(name))').eq('published', true).is('archived_at', null).order('menu_code')
  ]);
  if (categoryResult.error || itemResult.error) throw categoryResult.error ?? itemResult.error;
  const liveCategories = (categoryResult.data as CategoryRow[]).map((category) => ({
    id: category.slug as CategoryId, name: category.name, description: category.description
  }));
  const liveItems = (itemResult.data as unknown as ItemRow[]).map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category?.slug as CategoryId,
    subcategory: item.subcategory?.name ?? '',
    description: item.description || item.subcategory?.name || '',
    details: item.description || item.subcategory?.name || item.name,
    image: item.image_path,
    price: item.base_price_rwf,
    variants: item.variants?.filter((variant) => variant.available).map((variant) => ({ id: variant.id, name: variant.name, price: variant.price_rwf })),
    tags: item.tag_links?.flatMap((link) => link.tag ? [link.tag.name] : []) ?? [],
    available: item.available,
    published: item.published
  }));
  return { categories: liveCategories, items: liveItems };
}

export function useMenuCatalog() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ['menu-catalog'],
    queryFn: loadCatalog,
    initialData: { categories: fallbackCategories, items: fallbackItems },
    retry: isSupabaseConfigured ? 2 : false,
    staleTime: 30_000
  });

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    const channel = client.channel('consumer-menu-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'categories' }, () => queryClient.invalidateQueries({ queryKey: ['menu-catalog'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'subcategories' }, () => queryClient.invalidateQueries({ queryKey: ['menu-catalog'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'menu_items' }, () => queryClient.invalidateQueries({ queryKey: ['menu-catalog'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'menu_variants' }, () => queryClient.invalidateQueries({ queryKey: ['menu-catalog'] }))
      .subscribe();
    return () => { void client.removeChannel(channel); };
  }, [queryClient]);

  return { ...query.data, isLive: isSupabaseConfigured && !query.isError, isLoading: query.isLoading };
}
