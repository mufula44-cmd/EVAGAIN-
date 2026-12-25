import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { Logo } from '@/components/Logo';
import { Loader2 } from 'lucide-react';

type Mode = 'signup' | 'login';

export function AuthPage({ mode }: { mode: Mode }) {
  const { t, session, loading } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Already signed in: no reason to see login/signup again.
  useEffect(() => {
    if (!loading && session) navigate('/dashboard', { replace: true });
  }, [loading, session, navigate]);

  const mapAuthError = (code: string | undefined): string => {
    if (code === '23505' || code === 'user_already_exists') return t('auth_exists');
    if (code === '23514') return t('auth_weak_password');
    if (code === 'invalid_credentials') return t('auth_error');
    return t('auth_generic');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'signup') {
        const { data, error: err } = await supabase.auth.signUp({ email, password });
        if (err) {
          setError(mapAuthError(err.code));
          return;
        }
        if (data.session) {
          const { error: pErr } = await supabase.from('profiles').insert({
            full_name: fullName,
            phone,
          });
          if (pErr) {
            // Account exists; the dashboard self-heals the profile on first load.
            console.error('profile creation failed', pErr);
          }
        }
        navigate('/dashboard');
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) {
          setError(t('auth_error'));
          return;
        }
        navigate('/dashboard');
      }
    } catch {
      setError(t('auth_generic'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-navy-900">
      <div className="px-6 pt-8">
        <Link to="/">
          <Logo variant="light" />
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-navy-900">
            {mode === 'signup' ? t('signup_title') : t('login_title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {mode === 'signup' ? t('signup_sub') : t('login_sub')}
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="label" htmlFor="fullName">
                    {t('full_name')}
                  </label>
                  <input
                    id="fullName"
                    className="input"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jean Kabila"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="phone">
                    {t('phone')}
                  </label>
                  <input
                    id="phone"
                    className="input"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+243 82 000 0000"
                  />
                </div>
              </>
            )}
            <div>
              <label className="label" htmlFor="email">
                {t('email')}
              </label>
              <input
                id="email"
                type="email"
                className="input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.cd"
              />
            </div>
            <div>
              <label className="label" htmlFor="password">
                {t('password')}
              </label>
              <input
                id="password"
                type="password"
                className="input"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            )}
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === 'signup' ? t('signup_btn') : t('login_btn')}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600">
            {mode === 'signup' ? t('have_account') : t('no_account')}{' '}
            <Link
              to={mode === 'signup' ? '/login' : '/signup'}
              className="font-semibold text-emerald-600 hover:text-emerald-700"
            >
              {mode === 'signup' ? t('login_btn') : t('signup_btn')}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
