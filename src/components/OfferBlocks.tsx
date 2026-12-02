import type { ReactNode } from 'react';
import { Zap } from 'lucide-react';

type Module = {
  title: string;
  desc: string;
};

export function IntroBlock({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4 text-[15px] leading-[1.7] text-zinc-300 sm:text-base">{children}</div>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-gold-400">{children}</strong>;
}

export function ModulesBlock({ title, modules }: { title: string; modules: Module[] }) {
  return (
    <div className="mt-8 rounded-xl border border-white/[0.08] bg-ink-800 p-5 sm:p-6">
      <p className="mb-5 text-center font-serif text-lg font-bold text-white sm:text-xl">{title}</p>
      <ul className="space-y-4">
        {modules.map((m, i) => (
          <li key={m.title} className="flex gap-3.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 text-[11px] font-bold text-gold-400">
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-white sm:text-[15px]">{m.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-zinc-400 sm:text-sm">{m.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TrustLine({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 text-center text-[12px] leading-relaxed text-zinc-500 sm:text-[13px]">
      {children}
    </p>
  );
}

export function UrgencyNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 flex gap-3 rounded-lg border border-gold-500/20 bg-gold-500/[0.05] p-4">
      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={2.5} />
      <p className="text-[13px] leading-relaxed text-zinc-300 sm:text-sm">{children}</p>
    </div>
  );
}
