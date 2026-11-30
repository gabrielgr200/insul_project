import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PrivacyPreferencesButton from "../components/PrivacyPreferencesButton";

export const metadata: Metadata = {
  title: "Política de Privacidade | Insul",
  description: "Conheça o uso de dados pessoais, cookies e serviços externos no site da Insul e saiba como exercer seus direitos.",
};

const sections = [
  { id: "dados", title: "01. Quais dados são utilizados", paragraphs: [
    "Ao preencher o formulário de cadastro, você informa nome, e-mail e celular. Esses dados são encaminhados por e-mail para o atendimento responsável pelo site.",
    "Ao conversar com o assistente, você pode enviar mensagens, imagens e áudios. O conteúdo enviado e o histórico recente da conversa são utilizados para gerar respostas. Evite enviar documentos, senhas, dados financeiros ou informações pessoais sensíveis, suas ou de outras pessoas.",
    "O navegador também fornece informações técnicas de conexão, como endereço IP e dados da requisição, necessários à entrega das páginas e à proteção contra abuso. Com sua autorização, o Google Analytics recebe informações sobre a navegação e as interações no site.",
  ] },
  { id: "finalidades", title: "02. Para que usamos os dados", paragraphs: [
    "Os dados informados por você servem para responder solicitações, orientar sobre produtos e encaminhar pedidos de contato ou cadastro. O tratamento necessário a um atendimento solicitado pode envolver procedimentos preliminares relacionados a uma contratação; outras utilizações precisam de uma finalidade e base legal próprias.",
    "A análise de visitas é opcional e depende do consentimento registrado no painel de cookies. Informações técnicas também ajudam a manter o funcionamento e a segurança do site, prevenir abuso e atender obrigações aplicáveis.",
    "Recusar a análise de visitas não impede acessar o catálogo ou navegar pelas páginas. O consentimento para análise não autoriza, por si só, o envio de publicidade por e-mail ou telefone.",
  ] },
  { id: "cookies", title: "03. Cookies e preferências", paragraphs: [
    "O site guarda no armazenamento local do navegador a escolha de cookies e preferências como idioma e tema. A escolha de cookies vale por até 180 dias neste navegador. Se o armazenamento for apagado ou não estiver disponível, o painel poderá aparecer novamente.",
    "Cookies analíticos, como os da família _ga, são associados ao Google Analytics. Esse recurso só é carregado após o aceite. Você pode autorizar, recusar ou alterar a escolha no painel acessível pelo rodapé. Ao recusar após um aceite, o site desativa a medição e tenta remover os cookies analíticos acessíveis neste domínio; isso não apaga automaticamente dados já recebidos pelo fornecedor.",
  ] },
  { id: "fornecedores", title: "04. Serviços externos e compartilhamento", paragraphs: [
    "O Google Analytics é usado para análise opcional de visitas. O Puter é utilizado pelo assistente para gerar respostas, processar imagens e transcrever áudios; pode solicitar autenticação e utilizar provedores de inteligência artificial para executar essas funções. Quando a integração com OpenAI estiver habilitada no servidor, mensagens e contexto da conversa podem ser enviados à OpenAI.",
    "O serviço Resend realiza o envio dos dados do formulário por e-mail. Fontes também podem ser solicitadas ao Google Fonts, que recebe informações técnicas da conexão ao entregar esses arquivos. A hospedagem e os serviços de infraestrutura processam dados necessários à entrega e à segurança do site.",
    "Esses fornecedores podem processar dados em outros países, conforme a configuração e as condições de seus serviços. O uso dessas integrações deve observar as regras aplicáveis à proteção de dados e às transferências internacionais. Os links para a loja, WhatsApp, redes sociais e catálogo externo levam a serviços que possuem suas próprias políticas.",
  ] },
  { id: "retencao", title: "05. Conservação e segurança", paragraphs: [
    "A escolha de cookies permanece no navegador pelo prazo descrito acima. Os dados enviados pelo formulário passam a integrar a comunicação por e-mail com o atendimento. Conversas e anexos também podem ser tratados pelos fornecedores envolvidos, de acordo com suas políticas e configurações de retenção.",
    "Para conhecer os prazos aplicáveis a um atendimento específico ou solicitar a eliminação dos seus dados, utilize o contato abaixo. A eliminação pode estar sujeita às hipóteses legais de conservação, incluindo obrigações aplicáveis e exercício de direitos.",
    "O site utiliza validação de dados recebidos, limites de requisições e restrições de conteúdo para reduzir riscos. Nenhum sistema elimina completamente os riscos de acesso indevido ou falhas de segurança.",
  ] },
  { id: "direitos", title: "06. Seus direitos e contato", paragraphs: [
    "Nos termos da LGPD, você pode solicitar confirmação e acesso aos dados, correção de informações, informações sobre compartilhamento, revogação do consentimento e, quando cabível, anonimização, bloqueio, eliminação, portabilidade ou oposição ao tratamento.",
    "Para tratar de privacidade no site da Insul, utilize o canal de atendimento informado abaixo. Podemos solicitar informações proporcionais para confirmar sua identidade e proteger seus dados antes de atender uma solicitação. Você também pode apresentar uma petição à Autoridade Nacional de Proteção de Dados (ANPD), conforme os procedimentos da autoridade.",
  ] },
];

export default function PrivacyPolicyPage() {
  return <>
    <Header />
    <main id="inicio" lang="pt-BR" className="relative mx-auto w-full max-w-5xl px-6 pb-24 pt-36 text-center text-[#002d4d] sm:px-10 sm:pt-44 dark:text-white">
      <Link href="/" className="text-sm opacity-70 transition-colors hover:text-[#ff5500]">← Voltar para a Home</Link>
      <p className="mt-12 text-xs font-medium uppercase tracking-[.2em] text-[#ff5500]">Privacidade e transparência</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">Política de Privacidade</h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed opacity-75">Entenda como os dados são utilizados neste site e como controlar suas preferências.</p>
      <p className="mt-4 text-xs opacity-60">Última atualização: 18 de novembro de 2026.</p>
      <nav aria-label="Seções da política" className="my-12 flex flex-wrap justify-center gap-3 border-y border-[#002d4d]/10 py-6 dark:border-white/15">
        {sections.map(section => <a key={section.id} href={`#${section.id}`} className="rounded-full border border-[#002d4d]/15 px-4 py-2 text-xs transition-colors hover:border-[#ff5500] hover:text-[#ff5500] dark:border-white/25">{section.title.slice(4)}</a>)}
      </nav>
      <div className="mx-auto max-w-3xl space-y-12 text-left">
        {sections.map(section => <section key={section.id} id={section.id} className="scroll-mt-28">
          <h2 className="mb-5 text-xl font-semibold tracking-tight sm:text-2xl">{section.title}</h2>
          <div className="space-y-4 text-sm leading-7 opacity-80">{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          {section.id === "cookies" && <PrivacyPreferencesButton />}
          {section.id === "fornecedores" && <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a>
            <a href="https://puter.com/privacy" target="_blank" rel="noopener noreferrer">Puter</a>
            <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">OpenAI</a>
            <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Resend</a>
          </p>}
        </section>)}
        <div className="rounded-2xl border border-[#002d4d]/10 bg-[#edf3f6] p-6 dark:border-white/15 dark:bg-white/5">
          <h2 className="text-lg font-semibold">Fale com o atendimento</h2>
          <a className="mt-3 block break-all text-sm underline underline-offset-4" href="mailto:contato@casadascercas.com.br?subject=Privacidade%20-%20Site%20Insul">contato@casadascercas.com.br</a>
          <a className="mt-2 block text-sm" href="tel:+555137231519">(51) 3723-1519</a>
          <p className="mt-4 text-xs leading-relaxed opacity-70">Informe que sua solicitação se refere aos dados utilizados no site da Insul. Evite anexar documentos ou informações sensíveis no primeiro contato.</p>
        </div>
        <p className="text-xs leading-relaxed opacity-65">Este aviso pode ser atualizado quando os recursos ou práticas do site mudarem. Consulte também as <a className="underline underline-offset-4" href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares" target="_blank" rel="noopener noreferrer">orientações da ANPD sobre os direitos dos titulares</a>.</p>
      </div>
    </main>
    <Footer />
  </>;
}
