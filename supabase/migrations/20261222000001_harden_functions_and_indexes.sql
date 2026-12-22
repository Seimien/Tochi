-- Advisors: protect function resolution and cover all foreign-key access paths.
alter function public.set_updated_at() set search_path = public;
alter function public.make_order_reference() set search_path = public;
revoke all on function public.is_staff(public.staff_role) from public, anon, authenticated;

create index audit_logs_actor_index on public.audit_logs (actor_id);
create index media_assets_uploaded_by_index on public.media_assets (uploaded_by);
create index menu_item_tags_tag_index on public.menu_item_tags (tag_id);
create index menu_items_subcategory_index on public.menu_items (subcategory_id);
create index order_items_menu_item_index on public.order_items (menu_item_id);
create index order_items_variant_index on public.order_items (variant_id);
create index order_status_history_order_index on public.order_status_history (order_id);
create index order_status_history_changed_by_index on public.order_status_history (changed_by);
create index payment_verifications_verified_by_index on public.payment_verifications (verified_by);
