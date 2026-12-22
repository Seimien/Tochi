import { useEffect, useState, type FormEvent } from 'react';
import { LogOut, RefreshCw, ShieldCheck, UserPlus } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { formatRWF } from '../utils/currency';

type Profile = { full_name: string; role: 'owner' | 'manager' | 'staff' };
type Order = { id: string; reference: string; customer_name: string; customer_phone: string; status: string; payment_status: string; total_rwf: number; created_at: string };
type MenuRow = { id: string; menu_code: string; name: string; base_price_rwf: number | null; available: boolean; published: boolean };

export function Admin() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const [orders, setOrders] = useState<Order[]>([]); const [menu, setMenu] = useState<MenuRow[]>([]); const [loading, setLoading] = useState(false);
  const [staffName, setStaffName] = useState(''); const [staffEmail, setStaffEmail] = useState(''); const [staffPassword, setStaffPassword] = useState(''); const [staffRole, setStaffRole] = useState<'manager' | 'staff'>('staff'); const [staffMessage, setStaffMessage] = useState('');
  const load = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data: session } = await supabase.auth.getUser();
    if (!session.user) { setLoading(false); return; }
    const [profileResult, ordersResult, menuResult] = await Promise.all([
      supabase.from('admin_profiles').select('full_name,role').eq('id', session.user.id).single(),
      supabase.from('orders').select('id,reference,customer_name,customer_phone,status,payment_status,total_rwf,created_at').order('created_at', { ascending: false }).limit(30),
      supabase.from('menu_items').select('id,menu_code,name,base_price_rwf,available,published').order('menu_code')
    ]);
    if (profileResult.error || !profileResult.data) setError('This account is not authorised for TOCHI administration.');
    else { setProfile(profileResult.data as Profile); setOrders((ordersResult.data ?? []) as Order[]); setMenu((menuResult.data ?? []) as MenuRow[]); }
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);
  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (!supabase) return;
    setError(''); const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) { setError(signInError.message); return; } void load();
  };
  const signOut = async () => { await supabase?.auth.signOut(); setProfile(null); setOrders([]); setMenu([]); };
  const toggleItem = async (item: MenuRow) => { if (!supabase) return; await supabase.from('menu_items').update({ available: !item.available }).eq('id', item.id); void load(); };
  const updateOrder = async (order: Order, status: string) => { if (!supabase) return; await supabase.from('orders').update({ status }).eq('id', order.id); void load(); };
  const createStaff = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (!supabase) return;
    setStaffMessage('Creating account…');
    const { data, error: invokeError } = await supabase.functions.invoke('create-staff', { body: { fullName: staffName, email: staffEmail, password: staffPassword, role: staffRole } });
    if (invokeError || data?.error) { setStaffMessage(data?.error ?? invokeError?.message ?? 'Unable to create account.'); return; }
    setStaffName(''); setStaffEmail(''); setStaffPassword(''); setStaffMessage(`${data.email} added as ${data.role}.`);
  };

  if (!isSupabaseConfigured) return <main className="grid min-h-screen place-items-center bg-tochi-navy p-6 text-center text-white"><p>Add the Supabase publishable key in the deployment environment to enable the admin portal.</p></main>;
  if (!profile) return <main className="grid min-h-screen place-items-center bg-tochi-navy p-5"><form onSubmit={login} className="w-full max-w-sm rounded-sheet bg-white p-7 shadow-sheet"><ShieldCheck className="h-9 w-9 text-tochi-green" /><h1 className="mt-4 text-2xl font-semibold text-tochi-navy">TOCHI Admin</h1><p className="mt-1 text-sm text-tochi-ink/60">Authorised staff only</p><input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email" required className="mt-6 h-12 w-full rounded-control border px-3" /><input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" required className="mt-3 h-12 w-full rounded-control border px-3" />{error && <p className="mt-3 text-sm text-red-700">{error}</p>}<button className="mt-5 h-12 w-full rounded-control bg-tochi-green font-semibold text-white">SIGN IN</button></form></main>;
  const canManageMenu = profile.role === 'owner' || profile.role === 'manager';
  return <main className="min-h-screen bg-tochi-soft text-tochi-navy"><header className="flex flex-wrap items-center justify-between gap-4 bg-tochi-navy px-5 py-4 text-white"><div><p className="text-xs tracking-[0.18em] text-tochi-green">TOCHI EXCLUSIVE</p><h1 className="text-xl font-semibold">Operations dashboard</h1></div><div className="flex items-center gap-3"><span className="text-sm">{profile.full_name || profile.role}</span><button onClick={() => void load()} aria-label="Refresh dashboard"><RefreshCw className="h-5 w-5" /></button><button onClick={() => void signOut()} aria-label="Sign out"><LogOut className="h-5 w-5" /></button></div></header><div className="mx-auto grid max-w-7xl gap-5 p-5 lg:grid-cols-[1.25fr,1fr]"><section className="rounded-card bg-white p-5 shadow-card"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Live orders</h2><span className="text-sm text-tochi-ink/55">{orders.length} recent</span></div><div className="mt-4 space-y-3">{orders.length ? orders.map((order) => <article key={order.id} className="rounded-control border border-tochi-navy/10 p-4"><div className="flex justify-between gap-3"><div><p className="font-semibold">{order.reference}</p><p className="text-sm text-tochi-ink/60">{order.customer_name} - {order.customer_phone}</p></div><strong>{formatRWF(order.total_rwf)}</strong></div><div className="mt-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-tochi-soft px-2 py-1 text-xs">{order.status.replace(/_/g,' ')}</span><span className="rounded-full bg-tochi-soft px-2 py-1 text-xs">{order.payment_status.replace(/_/g,' ')}</span>{profile.role !== 'staff' && <select defaultValue={order.status} onChange={(event) => void updateOrder(order,event.target.value)} className="ml-auto rounded border px-2 py-1 text-sm"><option value="pending_confirmation">Pending confirmation</option><option value="awaiting_payment">Awaiting payment</option><option value="preparing">Preparing</option><option value="ready">Ready</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select>}</div></article>) : <p className="text-sm text-tochi-ink/60">No orders yet.</p>}</div></section><section className="rounded-card bg-white p-5 shadow-card"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Menu availability</h2>{profile.role === 'owner' && <span title="Only the owner can create staff"><UserPlus className="h-5 w-5 text-tochi-green" /></span>}</div><div className="mt-4 max-h-[45vh] space-y-2 overflow-y-auto">{menu.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 rounded-control border border-tochi-navy/10 px-3 py-2"><div><p className="text-sm font-medium">{item.menu_code} - {item.name}</p><p className="text-xs text-tochi-ink/55">{item.base_price_rwf === null ? 'Price pending' : formatRWF(item.base_price_rwf)}</p></div>{canManageMenu ? <button onClick={() => void toggleItem(item)} className={`rounded-full px-3 py-1 text-xs font-semibold ${item.available ? 'bg-tochi-green-soft text-tochi-green-dark' : 'bg-red-50 text-red-700'}`}>{item.available ? 'AVAILABLE' : 'SOLD OUT'}</button> : <span className="text-xs">{item.available ? 'Available' : 'Sold out'}</span>}</div>)}</div>{profile.role === 'owner' && <form onSubmit={createStaff} className="mt-5 border-t border-tochi-navy/10 pt-4"><h3 className="font-semibold">Add staff account</h3><p className="mt-1 text-xs text-tochi-ink/55">Only the platform owner can create accounts.</p><input value={staffName} onChange={(event) => setStaffName(event.target.value)} required placeholder="Staff name" className="mt-3 h-10 w-full rounded border px-2 text-sm"/><input value={staffEmail} onChange={(event) => setStaffEmail(event.target.value)} required type="email" placeholder="Staff email" className="mt-2 h-10 w-full rounded border px-2 text-sm"/><input value={staffPassword} onChange={(event) => setStaffPassword(event.target.value)} required type="password" minLength={12} placeholder="Temporary password (12+ characters)" className="mt-2 h-10 w-full rounded border px-2 text-sm"/><select value={staffRole} onChange={(event) => setStaffRole(event.target.value as 'manager' | 'staff')} className="mt-2 h-10 w-full rounded border px-2 text-sm"><option value="staff">Staff</option><option value="manager">Manager</option></select><button className="mt-3 h-10 w-full rounded bg-tochi-green text-sm font-semibold text-white">CREATE STAFF</button>{staffMessage && <p className="mt-2 text-xs text-tochi-ink/65">{staffMessage}</p>}</form>}</section></div>{loading && <p className="fixed bottom-4 right-4 rounded bg-tochi-navy px-3 py-2 text-sm text-white">Refreshing…</p>}</main>;
}
