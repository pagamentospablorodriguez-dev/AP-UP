// Bune - Wehlc Melan Avage Bune Tasa.



import OfferPage, {
  CtaButton,
  DeclineLink,
  Eyebrow,
  PriceBlock,
  useDeclineTransition,
} from '@/components/OfferPage';
import {
  IntroBlock,
  ModulesBlock,
  Strong,
  TrustLine,
  UrgencyNote,
} from '@/components/OfferBlocks';
import { isDemoMode, resolveCheckoutUrl } from '@/config';
import { goExternal, navigate } from '@/lib/router';

export default function Upsell2() {
  const decline = useDeclineTransition();

  const handleBuy = () => {
    const url = resolveCheckoutUrl('upsell2');
    if (url) goExternal(url);
    else navigate('/obrigado'); // modo teste
  };

  return (
    <OfferPage
      step="Etapa 2 de 2 • Última oferta antes da área de membros"
      headline={
        <>
          O Que Você Faz{' '}
          <span className="text-gold-400">Depois Que Ela Vira O Pescoço E Olha Pra Você?</span>
        </>
      }
      subheadline="Chamar o olhar é só o começo. Veja como manter a tensão na conversa, no WhatsApp/Instagram e puxar o encontro sem virar “amiguinho”."
    >
      <Eyebrow>Última etapa do funil • Fechamento do sistema</Eyebrow>

      <IntroBlock>
        <p>
          Você já sabe chamar o olhar. A atenção vem, a reação inicial acontece.{' '}
          <Strong>E é exatamente aí que a maioria perde tudo.</Strong>
        </p>
        <p>
          Quando puxa papo, vai pro WhatsApp ou Instagram, ou fica a sós com ela, o cara começa a
          falar demais, buscar validação, responder rápido demais — e em minutos a tensão que ele
          construiu evapora. Ele vira o "cara legal", o amigo, o colega divertido. E o clima morre
          ali, sem ele nem entender o que fez de errado.
        </p>
        <p>
          O <Strong>Protocolo Presença Selada</Strong> cobre exatamente o trecho que ninguém ensina:
          do instante pós-olhar até o encontro marcado.
        </p>
      </IntroBlock>

      <ModulesBlock
        title="O que você recebe no Protocolo Presença Selada (Do Olhar ao Encontro)"
        modules={[
          {
            title: 'A Regra do Pós-Olhar',
            desc: 'Como manter a tensão alta nos primeiros minutos de conversa sem forçar pose nem virar palhaço.',
          },
          {
            title: 'Mensagens de Alta Tensão (WhatsApp & Insta)',
            desc: 'O que mandar depois de cruzar com ela ou pegar o contato — curto, afiado e com intenção, sem parecer carente.',
          },
          {
            title: 'Conduzindo pro Encontro Sem Rodeios',
            desc: 'Como puxar o encontro real com naturalidade e segurança, sem pedidos, sem explicações e sem dar chance de fuga.',
          },
          {
            title: 'Blindagem Contra a “Friendzone”',
            desc: 'Como virar o jogo quando ela tenta te encaixar no modo amigo/colega — antes que o rótulo cole.',
          },
        ]}
      />

      <UrgencyNote>
        Este é o fechamento do sistema: a peça que conecta o código que você já tem ao resultado no
        mundo real.{' '}
        <span className="font-semibold text-gold-400">
          Não existe outra tela, e-mail ou botão depois desta com essa condição.
        </span>
      </UrgencyNote>

      <PriceBlock oldPrice="De R$ 247" price="R$ 97" />

      <CtaButton label="SIM! Quero o Protocolo Pós-Olhar por R$ 97" onClick={handleBuy} />

      <TrustLine>
        Fechamento completo do pós-olhar, WhatsApp/Insta e condução • Liberação imediata via Pix.
      </TrustLine>

      <DeclineLink
        label="Não, obrigado. Pular esta etapa →"
        onClick={() => decline(() => navigate('/downsell-2'))}
      />

      {isDemoMode('upsell2') && (
        <p className="mt-4 text-center text-[11px] tracking-wide text-zinc-600">
          Modo teste: o botão acima simula a compra e avança para a página de obrigado.
        </p>
      )}
    </OfferPage>
  );
}
