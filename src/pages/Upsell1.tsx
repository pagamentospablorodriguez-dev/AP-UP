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

export default function Upsell1() {
  const decline = useDeclineTransition();

  const handleBuy = () => {
    const url = resolveCheckoutUrl('upsell1');
    if (url) goExternal(url);
    else navigate('/downsell-1'); // modo teste
  };

  return (
    <OfferPage
      step="Etapa 1 de 2 • Pedido principal confirmado • Não feche esta página"
      headline={
        <>
          Você Já Acendeu O Interruptor.{' '}
          <span className="text-gold-400">
            Quer Forçar Isso Em 72 Horas Ou Esperar Semanas?
          </span>
        </>
      }
      subheadline="Quem deixa no ritmo natural costuma levar de 2 a 3 semanas pro sinal firmar. Elimine os pontos cegos que apagam sua energia sem você ver e acelere as primeiras reações."
    >
      <Eyebrow>Pedido confirmado — antes de ir para sua área de membros</Eyebrow>

      <IntroBlock>
        <p>
          Você acabou de garantir <Strong>O Código da Aura Predadora</Strong> — incluindo os
          protocolos de olhar e de noite. A base está nas suas mãos.
        </p>
        <p>
          Mas existe um gargalo silencioso que separa quem acelera de quem trava: o{' '}
          <Strong>ponto cego</Strong>. Você não enxerga os próprios deslizes inconscientes — tensão
          no ombro, respiração curta, desvio de olho na hora H, pressa pra falar — que cortam a
          energia no meio do caminho. É por isso que a maioria leva semanas até o sinal ficar
          estável: a base está certa, mas esses vazios invisíveis vão apagando a aura sem você
          perceber.
        </p>
      </IntroBlock>

      <ModulesBlock
        title="O que você recebe no Acelerador 72h + Diagnóstico de Ponto Cego"
        modules={[
          {
            title: 'Sequência de Choque de 72 Horas',
            desc: 'Passo a passo de 3 dias pra saturar o sinal logo no início e acelerar as primeiras reações reais — em vez de esperar o acaso.',
          },
          {
            title: 'O Mapa dos 7 Pontos Cegos',
            desc: 'Os deslizes invisíveis que apagam a aura, identificados um por um, e como cortar cada um deles na hora que acontecer.',
          },
          {
            title: 'Áudio de Reprogramação Matinal (Modo Turbo)',
            desc: 'Pra rodar antes de sair de casa e já entrar no ambiente com o motor quente — sem depender de disciplina ou humor.',
          },
        ]}
      />

      <UrgencyNote>
        Esta oferta existe apenas nesta tela, agora que seu pedido principal foi confirmado.{' '}
        <span className="font-semibold text-gold-400">
          Depois que você sair desta página, o Acelerador volta ao preço cheio de R$ 147.
        </span>
      </UrgencyNote>

      <PriceBlock oldPrice="De R$ 147" price="R$ 67" />

      <CtaButton
        label="SIM! Adicionar Acelerador 72h por R$ 67"
        onClick={handleBuy}
      />

      <TrustLine>
        Liberação imediata no mesmo acesso • Sem mensalidade • Garantia de 30 dias igual ao seu
        pedido principal.
      </TrustLine>

      <DeclineLink
        label="Não, obrigado. Seguir sem o acelerador →"
        onClick={() => decline(() => navigate('/downsell-1'))}
      />

      {isDemoMode('upsell1') && (
        <p className="mt-4 text-center text-[11px] tracking-wide text-zinc-600">
          Modo teste: o botão acima simula a compra e avança para a próxima etapa.
        </p>
      )}
    </OfferPage>
  );
}
