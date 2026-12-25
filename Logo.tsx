import { Globe, Wifi, Smartphone, ShieldCheck } from 'lucide-react';

export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const text = variant === 'light' ? 'text-white' : 'text-navy-900';
  return (
    <span className="flex items-center gap-2 select-none">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 shadow-md">
        <Globe className="h-5 w-5 text-emerald-400" />
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${text}`}>
        EVA<span className="text-emerald-500">GAIN</span>
      </span>
    </span>
  );
}

export function FeatureIcons() {
  return null;
}

export const ServiceIcons = { Wifi, Smartphone, ShieldCheck };
