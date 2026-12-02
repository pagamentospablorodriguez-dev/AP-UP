import type { ReactNode } from 'react';
import { useCallback } from 'react';
import { Check, Lock } from 'lucide-react';
import { usePageTransition } from '@/lib/usePageTransition';

type OfferPageProps = {
  step: string;
  headline: ReactNode;
  subheadline: string;
  children: ReactNode;
};

export default function OfferPage({ step, headline, subheadline, children }: OfferPageProps) {
  const { transitionClass } = usePageTransition();
  return (
    <div className="min-h-screen bg-ink-950 text-zinc-200 antialiased">
      <StatusBar step={step} />
      <main className="mx-auto w-full max-w-funnel px-5 pt-8 pb-14 sm:pt-10">
        <article className={transitionClass}>{children}</article>
        <footer className="mt-14 border-t border-white/[0.06] pt-6 text-center">
          <p className="mx-auto max-w-md text-[11px] leading-relaxed text-zinc-600">
            Este produto é um material educacional digital. Os resultados descritos são potenciais e
            variam conforme a aplicação individual de cada pessoa. Nenhum resultado é garantido.
          </p>
          <p className="mt-3 text-[11px] text-zinc-700">
            © {new Date().getFullYear()} O Código da Aura Predadora. Todos os direitos reservados.
          </p>
        </footer>
      </main>
    </div>
  );
}

function StatusBar({ step }: { step: string }) {
  return (
    <div className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/95 backdrop-blur">
      <p className="mx-auto flex max-w-funnel items-center justify-center gap-2 px-4 py-2 text-center text-[10px] font-semibold tracking-[0.18em] text-zinc-500 sm:text-[11px]">
        <Lock className="h-3 w-3 shrink-0 text-gold-500" strokeWidth={2.5} />
        <span className="uppercase">{step}</span>
      </p>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/[0.07] px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-gold-400 sm:text-[11px]">
      <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
      {children}
    </p>
  );
}

export function PriceBlock({
  oldPrice,
  price,
  installmentNote = 'Pagamento único no Pix • Liberação imediata',
}: {
  oldPrice?: string;
  price: string;
  installmentNote?: string;
}) {
  return (
    <div className="my-8 flex flex-col items-center">
      <div className="flex items-end justify-center gap-3">
        {oldPrice && (
          <span className="mb-2 text-lg font-medium text-zinc-500 line-through decoration-red-500/60 decoration-2">
            {oldPrice}
          </span>
        )}
        <span className="bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 bg-clip-text font-serif text-5xl font-black tracking-tight text-transparent sm:text-6xl">
          {price}
        </span>
      </div>
      <p className="mt-2 text-xs font-medium text-zinc-500">{installmentNote}</p>
    </div>
  );
}

export function CtaButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        onClick={onClick}
        className="group relative flex min-h-[56px] w-full max-w-md items-center justify-center rounded-[10px] bg-gradient-to-b from-[#E5B94C] to-[#C5922A] px-6 py-4 text-center text-sm font-extrabold uppercase tracking-wide text-ink-950 shadow-[0_10px_34px_-8px_rgba(212,168,67,0.55)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_12px_42px_-8px_rgba(212,168,67,0.65)] active:scale-[0.99] sm:min-h-[60px] sm:text-base"
      >
        {label}
      </button>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-500">
        <Check className="h-3 w-3 text-emerald-400" strokeWidth={3} />
        Pagamento via Pix • Liberação imediata • Acesso vitalício
      </p>
    </div>
  );
}

export function useDeclineTransition() {
  const { transitionTo } = usePageTransition();
  return useCallback((action: () => void) => transitionTo(action), [transitionTo]);
}

export function DeclineLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mx-auto mt-5 block max-w-md text-center text-xs text-zinc-500 transition-colors hover:text-zinc-300 sm:text-[13px]"
    >
      {label}
    </button>
  );
}
