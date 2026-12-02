/* ============================================================
   CONFIGURAÇÃO DO FUNIL — EDITE APENAS ESTE ARQUIVO
   ------------------------------------------------------------
   Cole abaixo os links de checkout do Cakto. Enquanto um link
   estiver vazio (''), o botão entra em MODO TESTE e apenas
   navega para a próxima etapa do funil (sem sair da página).
   ============================================================ */

export const CHECKOUT_URLS = {
  upsell1: 'https://pay.cakto.com.br/e2i5zvy_1401781', // Oferta R$ 67  -> link de checkout do Acelerador 72h
  downsell1: 'https://pay.cakto.com.br/hagw5nz_1401807', // Oferta R$ 29  -> link de checkout do Atalho de 72h
  upsell2: 'https://pay.cakto.com.br/sc7nrvf_1401814', // Oferta R$ 97  -> link de checkout do Protocolo Presença Selada
  downsell2: 'https://pay.cakto.com.br/5fg5hni_1401821', // Oferta R$ 47  -> link de checkout do Arsenal de Conversa
};

export const MEMBER_AREA_URL = 'https://aurapredadora-acesso.alaobra.co'; // Área de membros (usada na recusa do downsell 2)

/* Barra de navegação de teste (apenas para você visualizar as telas).
   Coloque false antes de publicar. */
export const SHOW_DEV_NAV = false;

/* ============================================================
   FIM DA CONFIGURAÇÃO — não é preciso editar além desta linha
   ============================================================ */

export type CheckoutKey = keyof typeof CHECKOUT_URLS;

export function resolveCheckoutUrl(key: CheckoutKey): string {
  return CHECKOUT_URLS[key].trim();
}

export function isDemoMode(key: CheckoutKey): boolean {
  return resolveCheckoutUrl(key) === '';
}

export function isMemberAreaDemo(): boolean {
  return MEMBER_AREA_URL.trim() === '';
}
