// Cloudflare Pages Function: GET /politica/?n=Empresa&e=email[&d=CNPJ][&c=Cidade][&p=inicio]
// Página inicial e política de privacidade do app de quem não tem site, para preencher a Meta e o Google
// (tutoriais em /tutoriais/). Os dados vêm só do link, gerado em /tutoriais/gerador/: nada é guardado.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const limpo = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const CSS = `body{margin:0;background:#F4F2F7;color:#1E1E25;font:17px/1.65 Inter,"Segoe UI",system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:48px 20px 64px}h1{font-size:clamp(30px,5vw,44px);line-height:1.1;letter-spacing:-.03em;margin:0 0 12px}
h2{font-size:22px;line-height:1.25;margin:36px 0 10px}p,li{margin:0 0 12px}ul{padding-left:22px}a{color:#6B3BF5}
.data{color:#5c5468;font-size:15px}.cartao{background:#fff;border:1px solid #e2dde9;padding:24px;margin:24px 0}
footer{max-width:760px;margin:0 auto;padding:0 20px 40px;color:#5c5468;font-size:14px}`;

function html(titulo, corpo, status = 200) {
  return new Response(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title><meta name="robots" content="noindex"><style>${CSS}</style></head><body><main>${corpo}</main><footer>Página publicada pela empresa acima com o gerador da <a href="https://agenticalab.com.br/tutoriais/">AgenticaLab</a>. A AgenticaLab não responde pelo tratamento de dados dessa empresa.</footer></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=3600', 'x-content-type-options': 'nosniff' } });
}

export function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams;
  const n = limpo(q.get('n'), 120), e = limpo(q.get('e'), 120), d = limpo(q.get('d'), 20), c = limpo(q.get('c'), 80);
  if (!n || !EMAIL.test(e)) {
    return html('Link incompleto', `<h1>Link incompleto</h1><p>Faltou o nome da empresa ou o e-mail de contato. Gere o link de novo em <a href="/tutoriais/gerador/">agenticalab.com.br/tutoriais/gerador</a>.</p>`, 400);
  }
  const N = esc(n), E = `<a href="mailto:${esc(e)}">${esc(e)}</a>`;
  const ident = [d ? `CNPJ ${esc(d)}` : '', c ? esc(c) : ''].filter(Boolean).join(' · ');
  const politica = '?' + new URLSearchParams([['n', n], ['e', e], ...(d ? [['d', d]] : []), ...(c ? [['c', c]] : [])]).toString();

  if (q.get('p') === 'inicio') {
    return html(n, `<h1>${N}</h1>${ident ? `<p class="data">${ident}</p>` : ''}
<div class="cartao"><p>A ${N} usa um aplicativo próprio, com agentes de inteligência artificial, para cuidar da rotina da empresa: ler e organizar e-mails, agenda e arquivos, publicar e responder nas redes sociais e acompanhar as campanhas de anúncios.</p>
<p>O aplicativo acessa somente as contas da própria ${N}, com autorização de quem administra cada conta, e não é oferecido ao público.</p></div>
<p>Contato: ${E}</p><p><a href="/politica/${esc(politica)}">Política de privacidade</a></p>`);
  }

  return html(`Política de privacidade · ${n}`, `<h1>Política de privacidade</h1><p class="data">${N}${ident ? ` · ${ident}` : ''}</p>
<p>Esta política explica como o aplicativo da ${N} trata dados pessoais ao acessar as contas da própria empresa, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD).</p>
<h2>1. Quem é o responsável</h2><p>A ${N} é a controladora dos dados tratados pelo aplicativo. Contato para assuntos de privacidade: ${E}.</p>
<h2>2. O que o aplicativo faz</h2><p>O aplicativo usa agentes de inteligência artificial para executar tarefas da rotina da empresa, sempre nas contas da própria ${N} e com autorização de quem as administra: ler e responder e-mails, organizar agenda e arquivos, publicar e responder em redes sociais e acompanhar campanhas de anúncios. Ações que gastam dinheiro, publicam conteúdo ou enviam mensagens dependem da aprovação de uma pessoa da empresa.</p>
<h2>3. Quais dados são tratados</h2><ul><li>Dados das contas conectadas pela empresa (Google, Meta e outras), como e-mails, eventos de agenda, arquivos, publicações, comentários, mensagens e métricas de anúncios.</li><li>Dados de contato de clientes e parceiros que aparecem nessas contas.</li><li>Registros técnicos de uso, para segurança e correção de erros.</li></ul>
<h2>4. Para que são usados</h2><p>Somente para executar as tarefas pedidas pela ${N}. Os dados não são vendidos, não são usados para publicidade de terceiros e não são usados para treinar modelos de inteligência artificial gerais.</p>
<h2>5. Dados do Google</h2><p>O uso e a transferência, para qualquer outro aplicativo, de informações recebidas das APIs do Google seguem a <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Política de Dados do Usuário dos Serviços de API do Google</a>, incluindo os requisitos de Uso Limitado (Limited Use).</p>
<h2>6. Com quem são compartilhados</h2><p>Com os provedores necessários para o aplicativo funcionar: hospedagem do servidor da empresa, os próprios serviços conectados (Google, Meta e outros) e provedores de modelos de linguagem, que recebem só o conteúdo necessário para cada tarefa, por contas de API cujos termos proíbem usar esses dados para treinar modelos.</p>
<h2>7. Segurança e guarda</h2><p>As chaves de acesso ficam no servidor da empresa, em arquivos protegidos, e não aparecem em telas nem em conversas. Os dados ficam guardados enquanto forem necessários para as tarefas ou enquanto a lei exigir.</p>
<h2 id="exclusao">8. Seus direitos e exclusão de dados</h2><p>Você pode pedir acesso, correção ou exclusão dos seus dados, ou saber como foram usados, escrevendo para ${E}. A resposta vem em até 15 dias.</p><p>Para desligar o acesso do aplicativo a uma conta, retire a autorização em <a href="https://myaccount.google.com/permissions" rel="noopener">myaccount.google.com/permissions</a> (Google) ou em Configurações &gt; Integrações comerciais (Facebook e Instagram). Depois disso, os tokens guardados são apagados.</p>
<h2>9. Mudanças</h2><p>Esta política pode ser atualizada. A versão em vigor é sempre a publicada neste endereço.</p>`);
}
