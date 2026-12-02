import { navigate } from '@/lib/router';

const LINKS: { path: string; label: string }[] = [  { path: '/upsell-1', label: 'Upsell 1' },
  { path: '/downsell-1', label: 'Downsell 1' },
  { path: '/upsell-2', label: 'Upsell 2' },
  { path: '/downsell-2', label: 'Downsell 2' },
  { path: '/obrigado', label: 'Obrigado' },
];

export default function DevNav({ currentPath }: { currentPath: string }) {
  const isActive = (linkPath: string) =>
    currentPath === linkPath || (currentPath !== '/' && currentPath.startsWith(linkPath));

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-ink-950/95 backdrop-blur">
      <div className="flex items-stretch justify-center divide-x divide-white/[0.08] overflow-x-auto">
        {LINKS.map((link) => (
          <a
            key={link.path}
            href={link.path}
            onClick={(e) => {
              e.preventDefault();
              navigate(link.path);
            }}
            className={`px-3 py-3 text-center text-[11px] font-semibold tracking-wide transition-colors ${
              isActive(link.path)
                ? 'bg-gold-500/15 text-gold-400'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
      <p className="pb-1.5 text-center text-[9px] tracking-[0.2em] text-zinc-700">
        NAVEGAÇÃO DE TESTE — {currentPath}
      </p>
    </nav>
  );
}
