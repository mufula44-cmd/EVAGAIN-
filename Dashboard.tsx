import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { Logo } from '@/components/Logo';
import type { DataBundle, Notification, PhoneService, Profile, Transaction } from '@/lib/supabase';
import {
  LayoutDashboard,
  Wifi,
  Smartphone,
  Bell,
  Receipt,
  User,
  ShieldCheck,
  LogOut,
  Loader2,
  Wallet,
  Globe,
  Menu,
  X,
  CheckCircle2,
  Plus,
} from 'lucide-react';

type Tab = 'home' | 'data' | 'phone' | 'notifications' | 'history' | 'profile' | 'admin';

export function Dashboard() {
  const { session, profile, t, lang, setLang, loading, refreshProfile } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !session) navigate('/login');
  }, [loading, session, navigate]);

  if (loading || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t('nav_dashboard'), icon: <LayoutDashboard className="h-5 w-5" /> },
    { id: 'data', label: 'EVAGAIN DATA', icon: <Wifi className="h-5 w-5" /> },
    { id: 'phone', label: 'EVAGAIN PHONE', icon: <Smartphone className="h-5 w-5" /> },
    { id: 'notifications', label: t('tab_notifications'), icon: <Bell className="h-5 w-5" /> },
    { id: 'history', label: t('tab_history'), icon: <Receipt className="h-5 w-5" /> },
    { id: 'profile', label: t('tab_profile'), icon: <User className="h-5 w-5" /> },
  ];
  if (profile?.role === 'admin') {
    navItems.push({ id: 'admin', label: t('tab_admin'), icon: <ShieldCheck className="h-5 w-5" /> });
  }

  const logout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-navy-900 p-4 text-white transition-transform md:static md:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-2 pt-2">
          <Logo variant="light" />
          <button className="md:hidden" onClick={() => setMenuOpen(false)} aria-label="Fermer">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setTab(item.id);
                setMenuOpen(false);
              }}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                tab === item.id
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-navy-100 hover:bg-white/10'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/10"
          >
            <Globe className="h-5 w-5" />
            {t('lang_switch')}
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-red-500/10"
          >
            <LogOut className="h-5 w-5" />
            {t('nav_logout')}
          </button>
        </nav>
      </aside>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setMenuOpen(false)} />
      )}

      <div className="flex-1 overflow-x-hidden">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8 md:hidden">
          <button onClick={() => setMenuOpen(true)} aria-label="Menu">
            <Menu className="h-6 w-6 text-navy-900" />
          </button>
          <Logo />
          <span className="w-6" />
        </header>
        <main className="mx-auto max-w-5xl p-4 sm:p-8">
          {tab === 'home' && <Overview onNavigate={setTab} />}
          {tab === 'data' && <DataSpace />}
          {tab === 'phone' && <PhoneSpace />}
          {tab === 'notifications' && <NotificationsTab />}
          {tab === 'history' && <HistoryTab />}
          {tab === 'profile' && <ProfileTab onSaved={refreshProfile} />}
          {tab === 'admin' && profile?.role === 'admin' && <AdminTab />}
        </main>
      </div>
    </div>
  );
}

function Overview({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  const { profile, t } = useApp();
  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">
        {t('dash_hello')}, {profile?.full_name || 'EVAGAIN'}
      </h1>
      <p className="mt-1 text-slate-500">{t('dash_title')}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="card bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-white">
          <div className="flex items-center gap-2 text-navy-200">
            <Wallet className="h-5 w-5" />
            {t('balance')}
          </div>
          <p className="mt-3 text-3xl font-extrabold">${Number(profile?.balance_usd ?? 0).toFixed(2)}</p>
          <p className="mt-2 text-sm text-navy-200">{t('mpesa_soon')}</p>
        </div>
        <button className="card p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lg" onClick={() => onNavigate('data')}>
          <Wifi className="h-7 w-7 text-emerald-600" />
          <h3 className="mt-3 text-lg font-bold text-navy-900">EVAGAIN DATA</h3>
          <p className="mt-1 text-sm text-slate-600">{t('feature_data_desc')}</p>
        </button>
        <button className="card p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lg" onClick={() => onNavigate('phone')}>
          <Smartphone className="h-7 w-7 text-emerald-600" />
          <h3 className="mt-3 text-lg font-bold text-navy-900">EVAGAIN PHONE</h3>
          <p className="mt-1 text-sm text-slate-600">{t('feature_phone_desc')}</p>
        </button>
        <button className="card p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lg" onClick={() => onNavigate('history')}>
          <Receipt className="h-7 w-7 text-emerald-600" />
          <h3 className="mt-3 text-lg font-bold text-navy-900">{t('tab_history')}</h3>
          <p className="mt-1 text-sm text-slate-600">{t('feature_secure_desc')}</p>
        </button>
      </div>
    </div>
  );
}

function usePurchase() {
  const { t, refreshProfile } = useApp();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const purchase = async (serviceType: 'data' | 'phone', ref: string) => {
    setBusyId(ref);
    setError(null);
    setSuccess(false);
    const { error: err } = await supabase.rpc('purchase_item', {
      p_service_type: serviceType,
      p_service_ref: ref,
      p_quantity: 1,
    });
    if (err) {
      setError(err.message.includes('Insufficient balance') ? t('insufficient_balance') : t('purchase_error'));
    } else {
      setSuccess(true);
      await refreshProfile();
    }
    setBusyId(null);
    return !err;
  };
  return { purchase, busyId, error, success, setSuccess };
}

function CatalogLayout({
  title,
  subtitle,
  children,
  feedback,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  feedback: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{title}</h1>
      <p className="mt-1 text-slate-500">{subtitle}</p>
      {feedback}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </div>
  );
}

function DataSpace() {
  const { t, lang } = useApp();
  const [bundles, setBundles] = useState<DataBundle[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const { purchase, busyId, error, success } = usePurchase();

  useEffect(() => {
    supabase
      .from('data_bundles')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data }) => {
        setBundles((data as DataBundle[]) ?? []);
        setLoadingList(false);
      });
  }, []);

  const dayUnit = lang === 'fr' ? 'j' : 'd';

  return (
    <CatalogLayout
      title="EVAGAIN DATA"
      subtitle={t('feature_data_desc')}
      feedback={
        <>
          {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {success && (
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {t('purchase_success')}
            </p>
          )}
        </>
      }
    >
      {loadingList ? (
        <Loader2 className="mt-10 h-8 w-8 animate-spin text-emerald-600" />
      ) : (
        bundles.map((b) => (
          <div key={b.id} className="card flex flex-col p-6 transition hover:shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">{b.name}</h3>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {b.validity_days} {dayUnit}
              </span>
            </div>
            <p className="mt-2 flex-1 text-sm text-slate-600">{b.description}</p>
            <p className="mt-4 text-2xl font-extrabold text-emerald-600">
              {(b.data_mb / 1024).toFixed(b.data_mb >= 1024 ? 0 : 2)} GB
            </p>
            <p className="mt-1 text-xs text-slate-400">{t('wallet_purchase_note')}</p>
            <button
              className="btn-primary mt-4 w-full !py-2 text-sm"
              disabled={busyId === b.id}
              onClick={() => purchase('data', b.id)}
            >
              {busyId === b.id ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {t('buy')} · ${Number(b.price_usd).toFixed(2)}
            </button>
          </div>
        ))
      )}
    </CatalogLayout>
  );
}

function PhoneSpace() {
  const { t } = useApp();
  const [services, setServices] = useState<PhoneService[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const { purchase, busyId, error, success } = usePurchase();

  useEffect(() => {
    supabase
      .from('phone_services')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data }) => {
        setServices((data as PhoneService[]) ?? []);
        setLoadingList(false);
      });
  }, []);

  return (
    <CatalogLayout
      title="EVAGAIN PHONE"
      subtitle={t('feature_phone_desc')}
      feedback={
        <>
          {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {success && (
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {t('purchase_success')}
            </p>
          )}
        </>
      }
    >
      {loadingList ? (
        <Loader2 className="mt-10 h-8 w-8 animate-spin text-emerald-600" />
      ) : (
        services.map((s) => (
          <div key={s.id} className="card flex flex-col p-6 transition hover:shadow-lg">
            <h3 className="text-lg font-bold text-navy-900">{s.name}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">{s.description}</p>
            <p className="mt-4 text-2xl font-extrabold text-emerald-600">
              ${Number(s.price_usd).toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-400">{t('wallet_purchase_note')}</p>
            <button
              className="btn-primary mt-4 w-full !py-2 text-sm"
              disabled={busyId === s.id}
              onClick={() => purchase('phone', s.id)}
            >
              {busyId === s.id ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {t('buy')} · ${Number(s.price_usd).toFixed(2)}
            </button>
          </div>
        ))
      )}
    </CatalogLayout>
  );
}

function NotificationsTab() {
  const { session, t } = useApp();
  const [items, setItems] = useState<Notification[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  const load = () => {
    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', session!.user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setItems((data as Notification[]) ?? []);
        setLoadingList(false);
      });
  };

  useEffect(load, []);

  const markAllRead = async () => {
    await supabase.from('notifications').update({ read: true }).eq('user_id', session!.user.id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{t('tab_notifications')}</h1>
        <button onClick={markAllRead} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          {t('mark_read')}
        </button>
      </div>
      {loadingList ? (
        <Loader2 className="mt-10 h-8 w-8 animate-spin text-emerald-600" />
      ) : items.length === 0 ? (
        <p className="mt-8 text-slate-500">{t('no_notifications')}</p>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              className={`card p-5 ${!n.read ? 'border-l-4 border-l-emerald-500' : 'opacity-70'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-navy-900">{n.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{n.body}</p>
                </div>
                {!n.read && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {new Date(n.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HistoryTab() {
  const { session, t } = useApp();
  const [items, setItems] = useState<Transaction[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  useEffect(() => {
    supabase
      .from('transactions')
      .select('*')
      .eq('user_id', session!.user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setItems((data as Transaction[]) ?? []);
        setLoadingList(false);
      });
  }, []);

  const statusLabel = (s: Transaction['status']) => {
    switch (s) {
      case 'completed':
        return t('completed');
      case 'failed':
        return t('failed');
      case 'cancelled':
        return t('cancelled');
      default:
        return t('pending');
    }
  };
  const statusClass = (s: Transaction['status']) => {
    switch (s) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-700';
      case 'failed':
        return 'bg-red-50 text-red-700';
      case 'cancelled':
        return 'bg-slate-100 text-slate-600';
      default:
        return 'bg-amber-50 text-amber-700';
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{t('tab_history')}</h1>
      {loadingList ? (
        <Loader2 className="mt-10 h-8 w-8 animate-spin text-emerald-600" />
      ) : items.length === 0 ? (
        <p className="mt-8 text-slate-500">{t('empty_transactions')}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="pb-3 pr-4">{t('date')}</th>
                <th className="pb-3 pr-4">{t('service')}</th>
                <th className="pb-3 pr-4">{t('amount')}</th>
                <th className="pb-3">{t('status')}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((tr) => (
                <tr key={tr.id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 text-slate-500">
                    {new Date(tr.created_at).toLocaleDateString()}{' '}
                    {new Date(tr.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="py-3 pr-4 font-medium text-navy-900">{tr.description}</td>
                  <td className="py-3 pr-4 font-semibold">${Number(tr.amount_usd).toFixed(2)}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(tr.status)}`}>
                      {statusLabel(tr.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ProfileTab({ onSaved }: { onSaved: () => Promise<void> }) {
  const { session, profile, t, lang, setLang } = useApp();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [busy, setBusy] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setSavedMsg(false);
    await supabase.from('profiles').update({ full_name: fullName, phone }).eq('id', profile!.id);
    await onSaved();
    setBusy(false);
    setSavedMsg(true);
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{t('my_profile')}</h1>
      <div className="card mt-8 p-8">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-900 text-xl font-bold text-white">
            {(profile?.full_name || 'E').slice(0, 1).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-bold text-navy-900">{profile?.full_name}</p>
            <p className="text-sm text-slate-500">{session?.user.email}</p>
          </div>
        </div>
        <form onSubmit={save} className="mt-8 space-y-4">
          <div>
            <label className="label" htmlFor="pName">
              {t('full_name')}
            </label>
            <input id="pName" className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="pPhone">
              {t('phone')}
            </label>
            <input id="pPhone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div>
            <span className="label">{t('email')}</span>
            <p className="rounded-lg bg-slate-50 px-3.5 py-2.5 text-slate-500">{session?.user.email}</p>
          </div>
          <div>
            <span className="label">{t('language')}</span>
            <button
              type="button"
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-navy-900 hover:bg-slate-50"
            >
              {t('lang_switch')}
            </button>
          </div>
          {savedMsg && (
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{t('saved')}</p>
          )}
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {t('save')}
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminTab() {
  const { t } = useApp();
  const [users, setUsers] = useState<Profile[]>([]);
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [creditUser, setCreditUser] = useState<string | null>(null);
  const [creditAmount, setCreditAmount] = useState('');
  const [creditBusy, setCreditBusy] = useState(false);
  const [creditMsg, setCreditMsg] = useState<string | null>(null);

  const load = () => {
    Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('transactions').select('*').order('created_at', { ascending: false }),
    ]).then(([u, tr]) => {
      setUsers((u.data as Profile[]) ?? []);
      setTxs((tr.data as Transaction[]) ?? []);
      setLoadingList(false);
    });
  };

  useEffect(load, []);

  const setStatus = async (id: string, status: Transaction['status']) => {
    await supabase.from('transactions').update({ status }).eq('id', id);
    setTxs((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  const credit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!creditUser) return;
    setCreditBusy(true);
    setCreditMsg(null);
    const amount = parseFloat(creditAmount);
    const { error } = await supabase.rpc('admin_credit_balance', {
      p_user: creditUser,
      p_amount: amount,
    });
    setCreditBusy(false);
    if (error) {
      setCreditMsg(t('purchase_error'));
      return;
    }
    setCreditMsg(t('admin_credit_success'));
    setCreditAmount('');
    setCreditUser(null);
    load();
  };

  const totalVolume = txs
    .filter((x) => x.status === 'completed')
    .reduce((sum, x) => sum + Number(x.amount_usd), 0);

  if (loadingList) return <Loader2 className="mt-10 h-8 w-8 animate-spin text-emerald-600" />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{t('tab_admin')}</h1>
      {creditMsg && (
        <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{creditMsg}</p>
      )}
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-slate-500">{t('total_users')}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy-900">{users.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">{t('total_transactions')}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy-900">{txs.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">{t('total_volume')}</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-600">${totalVolume.toFixed(2)}</p>
        </div>
      </div>

      <h2 className="mt-10 text-lg font-bold text-navy-900">{t('recent_users')}</h2>
      <div className="card mt-4 overflow-x-auto p-0">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="p-4">{t('name')}</th>
              <th className="p-4">{t('phone_short')}</th>
              <th className="p-4">{t('balance')}</th>
              <th className="p-4">{t('role')}</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {users.slice(0, 10).map((u) => (
              <tr key={u.id} className="border-b border-slate-100">
                <td className="p-4 font-medium text-navy-900">{u.full_name || '—'}</td>
                <td className="p-4 text-slate-600">{u.phone || '—'}</td>
                <td className="p-4 font-semibold">${Number(u.balance_usd).toFixed(2)}</td>
                <td className="p-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {u.role === 'admin' ? t('role_admin') : t('role_user')}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => setCreditUser(creditUser === u.id ? null : u.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {t('admin_credit')}
                  </button>
                  {creditUser === u.id && (
                    <form onSubmit={credit} className="mt-2 flex items-center gap-2">
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        max="10000"
                        required
                        value={creditAmount}
                        onChange={(e) => setCreditAmount(e.target.value)}
                        placeholder="10.00"
                        className="w-24 rounded-lg border border-slate-300 px-2 py-1.5 text-sm"
                      />
                      <button type="submit" className="btn-primary !px-3 !py-1.5 text-xs" disabled={creditBusy}>
                        {creditBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : t('admin_credit_confirm')}
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-lg font-bold text-navy-900">{t('all_transactions')}</h2>
      <div className="card mt-4 overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="p-4">{t('date')}</th>
              <th className="p-4">{t('description')}</th>
              <th className="p-4">{t('amount')}</th>
              <th className="p-4">{t('status')}</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((tr) => (
              <tr key={tr.id} className="border-b border-slate-100">
                <td className="p-4 text-slate-500">{new Date(tr.created_at).toLocaleDateString()}</td>
                <td className="p-4 font-medium text-navy-900">{tr.description}</td>
                <td className="p-4 font-semibold">${Number(tr.amount_usd).toFixed(2)}</td>
                <td className="p-4">
                  <select
                    value={tr.status}
                    onChange={(e) => setStatus(tr.id, e.target.value as Transaction['status'])}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
                  >
                    <option value="pending">{t('pending')}</option>
                    <option value="completed">{t('completed')}</option>
                    <option value="failed">{t('failed')}</option>
                    <option value="cancelled">{t('cancelled')}</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
