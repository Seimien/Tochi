import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

type StaffRole = "manager" | "staff";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://admin.tochiexculsive.online",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json"
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: corsHeaders });

  const authHeader = request.headers.get("Authorization");
  if (!authHeader) return new Response(JSON.stringify({ error: "Missing authorization" }), { status: 401, headers: corsHeaders });

  const url = Deno.env.get("SUPABASE_URL")!;
  const publishableKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const callerClient = createClient(url, publishableKey, { global: { headers: { Authorization: authHeader } } });
  const { data: { user }, error: userError } = await callerClient.auth.getUser();
  if (userError || !user) return new Response(JSON.stringify({ error: "Invalid session" }), { status: 401, headers: corsHeaders });
  const { data: profile } = await callerClient.from("admin_profiles").select("role,active").eq("id", user.id).single();
  if (!profile || !profile.active || profile.role !== "owner") return new Response(JSON.stringify({ error: "Only the owner can create staff accounts" }), { status: 403, headers: corsHeaders });

  const payload = await request.json();
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const fullName = typeof payload.fullName === "string" ? payload.fullName.trim() : "";
  const role: StaffRole = payload.role === "manager" ? "manager" : "staff";
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!/^\S+@\S+\.\S+$/.test(email) || fullName.length < 2 || fullName.length > 100 || password.length < 12) {
    return new Response(JSON.stringify({ error: "Enter a name, valid email, and password of at least 12 characters." }), { status: 400, headers: corsHeaders });
  }

  const admin = createClient(url, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email, password, email_confirm: true, user_metadata: { full_name: fullName }
  });
  if (createError || !created.user) return new Response(JSON.stringify({ error: createError?.message ?? "Unable to create account" }), { status: 400, headers: corsHeaders });
  const { error: profileError } = await admin.from("admin_profiles").insert({ id: created.user.id, full_name: fullName, role, active: true });
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return new Response(JSON.stringify({ error: "Could not assign staff role" }), { status: 500, headers: corsHeaders });
  }
  await admin.from("audit_logs").insert({ actor_id: user.id, action: "staff_created", entity_type: "admin_profile", entity_id: created.user.id, changes: { role, email } });
  return new Response(JSON.stringify({ id: created.user.id, email, role }), { status: 201, headers: corsHeaders });
});
