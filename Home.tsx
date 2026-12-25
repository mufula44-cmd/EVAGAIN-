import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/lib/AppContext';
import { Logo } from '@/components/Logo';
import { Wifi, Smartphone, ShieldCheck, Globe, Menu, X, Languages } from 'lucide-react';

export function Navbar() {
  const { session, t, lang, setLang } = useApp();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/10 bg-navy-900/95 backdrop-blur supports-[backdrop-filter]:bg-navy-900/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="EVAGAIN">
          <Logo variant="light" />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <button
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-1.5 rounded-lg border border-white/25 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Languages className="h-4 w-4" />
            {t('lang_switch')}
          </button>
          {session ? (
            <Link to="/dashboard" className="btn-primary !py-2 text-sm">
              {t('nav_dashboard')}
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-white/90 hover:text-white">
                {t('nav_login')}
              </Link>
              <Link to="/signup" className="btn-primary !py-2 text-sm">
                {t('nav_signup')}
              </Link>
            </>
          )}
        </nav>
        <button
          className="text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-navy-900 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            <button
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-sm font-semibold text-white"
            >
              <Languages className="h-4 w-4" />
              {t('lang_switch')}
            </button>
            {session ? (
              <Link to="/dashboard" className="btn-primary">
                {t('nav_dashboard')}
              </Link>
            ) : (
              <>
                <Link to="/login" className="rounded-lg px-3 py-2 text-white hover:bg-white/10">
                  {t('nav_login')}
                </Link>
                <Link to="/signup" className="btn-primary">
                  {t('nav_signup')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function Home() {
  const { t } = useApp();
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(60% 80% at 80% 10%, rgba(22,163,74,0.35) 0%, rgba(7,26,51,0) 60%), radial-gradient(50% 60% at 10% 90%, rgba(59,130,246,0.25) 0%, rgba(7,26,51,0) 60%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-sm font-semibold text-emerald-300">
            <Globe className="h-4 w-4" />
            RDC · Afrique · International
          </span>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            {t('hero_title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
            {t('hero_sub')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/signup" className="btn-primary w-full sm:w-auto">
              {t('hero_cta')}
            </Link>
            <a href="#services" className="btn-secondary w-full sm:w-auto">
              {t('hero_cta_secondary')}
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-navy-900">{t('services_title')}</h2>
        <p className="mt-3 text-center text-slate-600">{t('services_sub')}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <Wifi className="h-7 w-7 text-emerald-600" />,
              title: t('feature_data_title'),
              desc: t('feature_data_desc'),
            },
            {
              icon: <Smartphone className="h-7 w-7 text-emerald-600" />,
              title: t('feature_phone_title'),
              desc: t('feature_phone_desc'),
            },
            {
              icon: <ShieldCheck className="h-7 w-7 text-emerald-600" />,
              title: t('feature_secure_title'),
              desc: t('feature_secure_desc'),
            },
          ].map((f) => (
            <div
              key={f.title}
              className="card group p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 transition group-hover:bg-emerald-100">
                {f.icon}
              </span>
              <h3 className="text-xl font-bold text-navy-900">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('ready_title')}</h2>
          <p className="mt-3 text-navy-100">{t('ready_sub')}</p>
          <Link to="/signup" className="btn-primary mt-8">
            {t('hero_cta')}
          </Link>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} EVAGAIN · Kinshasa, RDC
      </footer>
    </main>
  );
}
