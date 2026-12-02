// Bune - Wehlc Melan Avage Bune Tasa.



import OfferPage, {
  CtaButton,
  DeclineLink,
  Eyebrow,
  PriceBlock,
  useDeclineTransition,
} from '@/components/OfferPage';
import { IntroBlock, Strong, TrustLine, UrgencyNote } from '@/components/OfferBlocks';
import { isDemoMode, isMemberAreaDemo, MEMBER_AREA_URL, resolveCheckoutUrl } from '@/config';
import { goExternal, navigate } from '@/lib/router';

export default function Downsell2() {
  const decline = useDeclineTransition();

  const handleBuy = () => {
    const url = resolveCheckoutUrl('downsell2');
    if (url) goExternal(url);
    else navigate('/obrigado'); // modo teste
  };

  const handleDecline = () => {
    if (isMemberAreaDemo()) navigate('/obrigado');
    else goExternal(MEMBER_AREA_URL);
  };

  return (
    <OfferPage
      step="Etapa 2 de 2 • Última oferta antes da área de membros"
      headline={
        <>
          Leve Apenas O{' '}
          <span className="text-gold-400">Arsenal De Conversa & Pós-Olhar Por R$ 47.</span>
        </>
      }
      subheadline="Tenha na mão o que dizer na hora H, no WhatsApp e no Instagram pra não travar quando ela der abertura."
    >
      <Eyebrow>Última chance • Oferta de encerramento</Eyebrow>

      <IntroBlock>
        <p>
          Direto ao ponto: um arsenal de{' '}
          <Strong>mensagens prontas de alta tensão</Strong> pra usar no WhatsApp e no Instagram,
          como conduzir a conversa sem virar "amigo" e como não deixar o clima esfriar depois do
          primeiro contato.
        </p>
        <p>
          É o material pra abrir, olhar, aplicar na hora. Sem teoria longa: o que dizer, quando
          dizer e como não travar quando ela der abertura.
        </p>
      </IntroBlock>

      <UrgencyNote>
        Encerramento do funil: depois desta tela você vai direto pra área de membros e essa
        condição não se repete.
      </UrgencyNote>

      <PriceBlock oldPrice="De R$ 97" price="R$ 47" />

      <CtaButton label="ADICIONAR ARSENAL DE CONVERSA POR R$ 47" onClick={handleBuy} />

      <TrustLine>
        Respostas e condução prontas pra aplicar na hora • Liberação imediata via Pix.
      </TrustLine>

      <DeclineLink
        label="Não quero, ir direto para o acesso →"
        onClick={() => decline(handleDecline)}
      />

      {isDemoMode('downsell2') && (
        <p className="mt-4 text-center text-[11px] tracking-wide text-zinc-600">
          Modo teste: os botões acima simulam a compra e levam à página de obrigado.
        </p>
      )}
    </OfferPage>
  );
}
