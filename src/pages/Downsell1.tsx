// Bune - Wehlc Melan Avage Bune Tasa.


import OfferPage, {
  CtaButton,
  DeclineLink,
  Eyebrow,
  PriceBlock,
  useDeclineTransition,
} from '@/components/OfferPage';
import { IntroBlock, Strong, TrustLine, UrgencyNote } from '@/components/OfferBlocks';
import { isDemoMode, resolveCheckoutUrl } from '@/config';
import { goExternal, navigate } from '@/lib/router';

export default function Downsell1() {
  const decline = useDeclineTransition();

  const handleBuy = () => {
    const url = resolveCheckoutUrl('downsell1');
    if (url) goExternal(url);
    else navigate('/upsell-2'); // modo teste
  };

  return (
    <OfferPage
      step="Etapa 1 de 2 • Pedido principal confirmado • Não feche esta página"
      headline={
        <>
          Sem O Diagnóstico Completo.{' '}
          <span className="text-gold-400">Leve Só O Atalho De 72 Horas Por R$ 37.</span>
        </>
      }
      subheadline="Versão direta de 3 dias pra quem quer testar reações reais rápido, sem esperar semanas e sem pagar R$ 67 hoje."
    >
      <Eyebrow>Condição reduzida • Apenas nesta tela</Eyebrow>

      <IntroBlock>
        <p>
          Sem enrolação: esta é a versão enxuta do acelerador. Só o{' '}
          <Strong>cronograma prático de 72 horas</Strong> pra acelerar os primeiros sinais no seu
          dia a dia — na rua, no trabalho, na academia ou no rolê — sem ficar esperando semanas pra
          coisa "engrenar sozinha".
        </p>
        <p>
          Você segue o passo a passo de 3 dias junto com o código que já comprou e sente a diferença
          nas primeiras interações. Simples assim.
        </p>
      </IntroBlock>

      <UrgencyNote>
        Esta condição de R$ 37 é exclusiva para quem acabou de confirmar o pedido principal e só
        existe nesta tela. Se você sair, ela não aparece de novo.
      </UrgencyNote>

      <PriceBlock oldPrice="De R$ 67" price="R$ 37" />

      <CtaButton label="QUERO SÓ O ATALHO DE 72H POR R$ 37" onClick={handleBuy} />

      <TrustLine>
        Apenas o atalho de 72h, sem rodeios • Liberação imediata via Pix.
      </TrustLine>

      <DeclineLink
        label="Não quero adicionar nada. Continuar →"
        onClick={() => decline(() => navigate('/upsell-2'))}
      />

      {isDemoMode('downsell1') && (
        <p className="mt-4 text-center text-[11px] tracking-wide text-zinc-600">
          Modo teste: o botão acima simula a compra e avança para a próxima etapa.
        </p>
      )}
    </OfferPage>
  );
}
