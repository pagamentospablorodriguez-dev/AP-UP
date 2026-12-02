// Bune - Wehlc Melan Avage Bune Tasa.


import { CheckCircle2, Zap } from 'lucide-react';
import { isMemberAreaDemo, MEMBER_AREA_URL } from '@/config';
import { goExternal } from '@/lib/router';
import OfferPage from '@/components/OfferPage';

export default function ThankYou() {
  const handleAccess = () => {
    if (isMemberAreaDemo()) return; // sem link configurado: fica na tela
    goExternal(MEMBER_AREA_URL);
  };

  return (
    <OfferPage
      step="Pedido confirmado • Bem-vindo"
      headline={
        <>
          Tudo Certo. <span className="text-gold-400">Seu Acesso Foi Liberado.</span>
        </>
      }
      subheadline="Seu pedido foi processado com sucesso e seus materiais já estão disponíveis na sua área de membros."
    >
      <div className="mt-6 flex justify-center">
        <CheckCircle2 className="h-16 w-16 text-emerald-400" strokeWidth={1.5} />
      </div>

      <div className="mt-8 space-y-4 text-[15px] leading-[1.7] text-zinc-300 sm:text-base">
        <p className="text-center">
          Guarde este caminho: é por aqui que você vai acessar todo o conteúdo sempre que quiser,
          com <span className="font-semibold text-gold-400">acesso vitalício</span>.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-white/[0.08] bg-ink-800 p-5 sm:p-6">
        <p className="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-white">
          <Zap className="h-4 w-4 text-gold-400" strokeWidth={2.5} />
          Recomendação de início
        </p>
        <ul className="space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
          <li className="flex gap-2.5">
            <span className="text-gold-400">1.</span>
            Leia o Módulo 1 completo antes de pular para qualquer protocolo.
          </li>
          <li className="flex gap-2.5">
            <span className="text-gold-400">2.</span>
            Aplique o primeiro protocolo já hoje — o material é feito para ação imediata.
          </li>
          <li className="flex gap-2.5">
            <span className="text-gold-400">3.</span>
            Volte sempre que precisar: seu acesso não expira.
          </li>
        </ul>
      </div>

      <div className="mt-10 flex flex-col items-center">
        <button
          onClick={handleAccess}
          className="w-full max-w-md rounded-[10px] bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 px-6 py-4 sm:py-5 text-center text-sm font-extrabold uppercase tracking-wide text-ink-950 shadow-[0_8px_30px_-6px_rgba(212,168,67,0.45)] transition-all duration-200 hover:brightness-110 active:scale-[0.99] sm:py-5 sm:text-base"
        >
          Acessar minha área de membros
        </button>
        {isMemberAreaDemo() && (
          <p className="mt-3 text-center text-[11px] tracking-wide text-zinc-600">
            Modo teste: configure MEMBER_AREA_URL no arquivo de configuração para o botão levar à
            sua área de membros real.
          </p>
        )}
      </div>
    </OfferPage>
  );
}
