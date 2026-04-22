import * as React from "react";

// Import assets properly for Vite
import avisoTopoImg from "./assets/Versao-computador-7-scaled-e1741629982968-2048x204.jpg";
import bannerTopoDesktopImg from "./assets/Versao-computador-scaled.jpg";
import bannerTopoMobileImg from "./assets/eDICAO-2188-x-3500-px-1-scaled.jpg";
import videoMp4File from "./assets/Design-sem-nome.mp4";
import videoPosterImg from "./assets/videokso.png";
import certificado1Img from "./assets/Copia-de-CERTIFICADOS-1536x1086.jpg";
import certificado2Img from "./assets/Copia-de-CERTIFICADOS-1-e1758588532287-1536x678.jpg";
import depoimentosImg from "./assets/DEPOIMENTO-1-864x1536.jpg";
import selosCheckoutImg from "./assets/checkout-e1689811201178-2048x425.png";
import seloGarantiaImg from "./assets/GC8RSmP-KH76dZml.png";

const PINK = "#ff2d87";
const PINK_SOFT = "rgba(255,45,135,0.12)";
const GREEN = "#10b981";
const CHECKOUT_10 = "https://pay.lowify.com.br/checkout?product_id=2aJMCN"; // Plano Básico R$10
const CHECKOUT_17 = "https://pay.lowify.com.br/checkout?product_id=odZfl6"; // Plano Premium R$17,90 (upsell)
const CHECKOUT_27 = "https://pay.lowify.com.br/checkout?product_id=rkWPbh"; // Plano Premium R$27

const ASSETS = {
  avisoTopo: avisoTopoImg,
  bannerTopoDesktop: bannerTopoDesktopImg,
  bannerTopoMobile: bannerTopoMobileImg,
  videoMp4: videoMp4File,
  videoPoster: videoPosterImg,
  certificado1: certificado1Img,
  certificado2: certificado2Img,
  depoimentos: depoimentosImg,
  selosCheckout: selosCheckoutImg,
  seloGarantia: seloGarantiaImg,
};

const MODULOS = [
  "Preparação dos Fios",
  "Técnica de Hidratação",
  "Trança Clássica",
  "Trança Embutida",
  "Trança Nagô",
  "Técnica Box Braids",
  "Técnica Twist",
  "Tranças para Cabelos Cacheados",
  "Como identificar o tipo de cabelo do cliente",
  "Tranças Afro",
  "Penteados com Tranças",
  "Tranças Sem Erros",
  "Finalização ideal para cada tipo de trança",
  "Manutenção e Cuidados com Tranças",
  "Tranças para Valorizar o Rosto",
];

const fontDisplay = { fontFamily: '"Playfair Display", serif' };
const fontBody = { fontFamily: '"Inter", system-ui, sans-serif' };

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full shrink-0"
      style={{
        width: size + 8,
        height: size + 8,
        background: PINK_SOFT,
        color: PINK,
      }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="3">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
      </svg>
    </span>
  );
}

function CtaButton({
  href,
  children,
  variant = "primary",
  full,
  green,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  full?: boolean;
  green?: boolean;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === "#planos") {
      e.preventDefault();
      const planosSection = document.getElementById("planos");
      if (planosSection) {
        planosSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const base =
    "inline-flex items-center justify-center px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300";
  if (variant === "ghost") {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={`${base} ${full ? "w-full" : ""} border text-white hover:bg-white/5`}
        style={{ borderColor: "rgba(255,255,255,0.15)" }}
      >
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      onClick={handleClick}
      className={`${base} ${full ? "w-full" : ""} text-white hover:scale-[1.02]`}
      style={{
        background: green
          ? `linear-gradient(135deg, ${GREEN}, #059669)`
          : `linear-gradient(135deg, ${PINK}, #ff5ea1)`,
        boxShadow: green
          ? "0 10px 30px -10px rgba(16,185,129,0.55)"
          : "0 10px 30px -10px rgba(255,45,135,0.55)",
      }}
    >
      {children}
    </a>
  );
}

function PlanCard({
  price,
  title,
  subtitle,
  features,
  href,
  highlight,
  greenButton,
  onClick,
}: {
  price: string;
  title: string;
  subtitle: string;
  features: string[];
  href: string;
  highlight?: boolean;
  greenButton?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <div
      className="relative rounded-2xl p-8 flex flex-col"
      style={{
        background: highlight
          ? "linear-gradient(180deg, rgba(255,45,135,0.08), rgba(20,20,20,0.6))"
          : "rgba(20,20,20,0.6)",
        border: highlight
          ? `1px solid ${PINK}`
          : "1px solid rgba(255,255,255,0.08)",
        boxShadow: highlight
          ? "0 25px 60px -25px rgba(255,45,135,0.6)"
          : "0 20px 40px -20px rgba(0,0,0,0.6)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="text-center">
        <p className="text-[11px] tracking-[0.2em] uppercase text-white/50">
          {subtitle}
        </p>
        <h3 className="mt-2 text-xl font-semibold" style={fontDisplay}>
          {title}
        </h3>

        <div className="mt-6">
          <p className="text-xs text-white/50">
            de <s>R$ 97,00</s> por
          </p>
          <div className="mt-1 flex items-start justify-center gap-1">
            <span className="text-lg mt-2 text-white/70">R$</span>
            <span
              className="text-6xl font-bold tracking-tight"
              style={{ ...fontDisplay, color: highlight ? PINK : "#fff" }}
            >
              {price}
            </span>
          </div>
          <p className="text-[11px] text-white/40 mt-1">Pagamento único</p>
        </div>
      </div>

      <div
        className="my-7 h-px w-full"
        style={{ background: "rgba(255,255,255,0.08)" }}
      />

      <ul className="space-y-3 text-sm flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <CheckIcon />
            <span className="text-white/85 leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        {onClick ? (
          <button
            onClick={onClick}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 w-full text-white hover:scale-[1.02]"
            style={{
              background: greenButton
                ? `linear-gradient(135deg, ${GREEN}, #059669)`
                : `linear-gradient(135deg, ${PINK}, #ff5ea1)`,
              boxShadow: greenButton
                ? "0 10px 30px -10px rgba(16,185,129,0.55)"
                : "0 10px 30px -10px rgba(255,45,135,0.55)",
            }}
          >
            Quero este plano
          </button>
        ) : (
          <CtaButton href={href} full green={greenButton}>
            Quero este plano
          </CtaButton>
        )}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[11px] tracking-[0.3em] uppercase text-white/50 text-center"
      style={fontBody}
    >
      {children}
    </p>
  );
}

function UpsellModal({ isOpen, onClose, onAccept }: { isOpen: boolean; onClose: () => void; onAccept: () => void }) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold"
        >
          ×
        </button>

        {/* Ícone */}
        <div className="flex justify-center mb-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{ background: "#fbbf24" }}
          >
            🏷️
          </div>
        </div>

        {/* Título */}
        <h2 className="text-center text-2xl font-bold mb-2" style={{ color: "#1f2937" }}>
          Espera! 🎁 <span style={{ color: PINK }}>Oferta especial</span> pra você
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Antes de levar só o básico, olha essa condição exclusiva:
        </p>

        {/* Box da oferta */}
        <div
          className="rounded-2xl p-6 mb-6"
          style={{ background: "rgba(255,45,135,0.05)", border: `2px solid ${PINK}` }}
        >
          {/* Badge desconto */}
          <div className="flex justify-center mb-4">
            <span
              className="px-4 py-1 rounded-full text-xs font-bold uppercase"
              style={{ background: "#fbbf24", color: "#1f2937" }}
            >
              ⚡ DESCONTO EXCLUSIVO
            </span>
          </div>

          <h3 className="text-center text-xl font-bold mb-3" style={{ color: "#1f2937" }}>
            Leve o Plano Premium Completo
          </h3>

          <div className="text-center mb-4">
            <span className="text-gray-400 line-through text-lg">R$ 27,00</span>
            <div className="text-5xl font-bold" style={{ color: PINK }}>
              R$ 17,90
            </div>
            <p className="text-sm text-gray-600 mt-2">
              à vista, com TODOS os bônus + materiais extras
            </p>
          </div>

          {/* Lista de benefícios */}
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Guia de Precificação para Trancistas</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Aula Bônus: Técnicas de Tranças Nagô e Knotless</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Pack de Artes para Instagram da Trancista</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Acesso vitalício a todas as atualizações</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Garantia incondicional de 7 dias</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: PINK }}>✓</span>
              <span>Suporte prioritário</span>
            </li>
          </ul>
        </div>

        {/* Botão aceitar */}
        <a
          href={CHECKOUT_17}
          className="block w-full text-center py-4 rounded-full font-bold text-white text-lg mb-4 hover:scale-[1.02] transition-transform"
          style={{ background: `linear-gradient(135deg, ${PINK}, #ff5ea1)`, boxShadow: `0 10px 30px -10px rgba(255,45,135,0.6)` }}
        >
          APROVEITAR PROMOÇÃO POR R$ 17,90
        </a>

        {/* Link recusar */}
        <button
          onClick={onClose}
          className="block w-full text-center py-3 text-base font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          style={{ color: "#1f2937", border: "2px solid #e5e7eb" }}
        >
          Não, prefiro o plano básico de R$ 10,00
        </button>

        {/* Aviso */}
        <p className="text-center text-xs mt-4" style={{ color: "#fbbf24" }}>
          ⚠️ Oferta válida apenas nesta tela
        </p>
      </div>
    </div>
  );
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 2,
    minutes: 49,
    seconds: 30,
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Timer acabou
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  return (
    <div className="mt-10 max-w-lg mx-auto">
      <p className="text-sm text-white/70 mb-6 tracking-wide">
        ⏰ A oferta termina em:
      </p>
      <div className="flex items-center justify-center gap-3 md:gap-4">
        {/* Horas */}
        <div
          className="flex flex-col items-center justify-center rounded-2xl p-4 md:p-6 min-w-[90px] md:min-w-[110px]"
          style={{
            background: "rgba(255,45,135,0.08)",
            border: `1px solid ${PINK}`,
            boxShadow: `0 10px 30px -15px ${PINK}`,
          }}
        >
          <span
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ ...fontDisplay, color: PINK }}
          >
            {formatNumber(timeLeft.hours)}
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 mt-2">
            Horas
          </span>
        </div>

        <span className="text-2xl text-white/30 font-bold">:</span>

        {/* Minutos */}
        <div
          className="flex flex-col items-center justify-center rounded-2xl p-4 md:p-6 min-w-[90px] md:min-w-[110px]"
          style={{
            background: "rgba(255,45,135,0.08)",
            border: `1px solid ${PINK}`,
            boxShadow: `0 10px 30px -15px ${PINK}`,
          }}
        >
          <span
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ ...fontDisplay, color: PINK }}
          >
            {formatNumber(timeLeft.minutes)}
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 mt-2">
            Minutos
          </span>
        </div>

        <span className="text-2xl text-white/30 font-bold">:</span>

        {/* Segundos */}
        <div
          className="flex flex-col items-center justify-center rounded-2xl p-4 md:p-6 min-w-[90px] md:min-w-[110px]"
          style={{
            background: "rgba(255,45,135,0.08)",
            border: `1px solid ${PINK}`,
            boxShadow: `0 10px 30px -15px ${PINK}`,
          }}
        >
          <span
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ ...fontDisplay, color: PINK }}
          >
            {formatNumber(timeLeft.seconds)}
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 mt-2">
            Segundos
          </span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showUpsellModal, setShowUpsellModal] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleBasicPlanClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowUpsellModal(true);
  };

  const handleVideoPlay = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
    }
  };

  return (
    <div
      className="min-h-screen bg-black text-white antialiased"
      style={fontBody}
    >
      <UpsellModal
        isOpen={showUpsellModal}
        onClose={() => {
          setShowUpsellModal(false);
          window.location.href = CHECKOUT_10;
        }}
        onAccept={() => {
          setShowUpsellModal(false);
          window.location.href = CHECKOUT_17;
        }}
      />

      {/* Imagem de aviso no topo */}
      <div className="w-full">
        <img
          src={ASSETS.avisoTopo}
          alt="Último dia para adquirir em valor promocional"
          className="w-full h-auto block"
        />
      </div>

      {/* Banner topo */}
      <div className="w-full">
        {/* Imagem para desktop */}
        <img
          src={ASSETS.bannerTopoDesktop}
          alt="Formação Completa Tranças Profissionais"
          className="hidden md:block w-full h-auto"
        />
        {/* Imagem para mobile */}
        <img
          src={ASSETS.bannerTopoMobile}
          alt="Formação Completa Tranças Profissionais"
          className="block md:hidden w-full h-auto"
        />
      </div>

      {/* Cabeçalho minimalista após banner */}
      <section className="max-w-3xl mx-auto px-6 pt-14 pb-10 text-center">
        <SectionLabel>Formação Profissional</SectionLabel>
        <h1
          className="mt-5 text-4xl md:text-5xl leading-[1.1] font-semibold"
          style={fontDisplay}
        >
          Domine a arte das{" "}
          <span style={{ color: PINK }}>tranças profissionais</span>
        </h1>
        <p className="mt-5 text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Do básico ao avançado, com certificado reconhecido em todo território
          nacional. Aprenda no seu ritmo, com acesso vitalício.
        </p>
        <div className="mt-8">
          <CtaButton href="#planos">Ver planos</CtaButton>
        </div>
      </section>

      {/* Vídeo */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <SectionLabel>O método</SectionLabel>
          <h2
            className="mt-4 text-2xl md:text-3xl font-semibold"
            style={fontDisplay}
          >
            Destaque-se da concorrência
            <br />
            com técnicas profissionais
          </h2>
        </div>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 60px -30px rgba(0,0,0,0.8)",
          }}
        >
          <video
            ref={videoRef}
            className="w-full h-auto block bg-black"
            src={ASSETS.videoMp4}
            poster={ASSETS.videoPoster}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={handleVideoPlay}
          />
        </div>
      </section>

      {/* Módulos */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <SectionLabel>Conteúdo do curso</SectionLabel>
          <h2
            className="mt-4 text-2xl md:text-3xl font-semibold"
            style={fontDisplay}
          >
            Tudo o que você vai aprender
          </h2>
        </div>

        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          {MODULOS.map((m) => (
            <li
              key={m}
              className="flex items-center gap-3 text-[15px] text-white/85 py-2"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >
              <CheckIcon />
              <span>{m}</span>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          <CtaButton href="#planos">Quero participar</CtaButton>
        </div>
      </section>

      {/* Certificado */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <SectionLabel>Certificação</SectionLabel>
        <h2
          className="mt-4 text-3xl md:text-4xl font-semibold leading-tight"
          style={fontDisplay}
        >
          Receba um lindo
          <br />
          <span style={{ color: PINK }}>Certificado de Conclusão</span>
        </h2>
        <p className="mt-4 text-white/65 max-w-md mx-auto">
          Torne-se uma profissional certificada. Reconhecidos em todo o
          território nacional.
        </p>

        <div className="mt-10 space-y-4">
          <img
            src={ASSETS.certificado1}
            alt="Certificado de conclusão"
            className="w-full h-auto rounded-xl"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          />
          <img
            src={ASSETS.certificado2}
            alt="Alunas com certificado"
            className="w-full h-auto rounded-xl"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          />
        </div>
      </section>

      {/* Depoimentos */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <SectionLabel>Depoimentos</SectionLabel>
        <h2
          className="mt-4 text-3xl md:text-4xl font-semibold"
          style={fontDisplay}
        >
          O que dizem nossas alunas
        </h2>
        <img
          src={ASSETS.depoimentos}
          alt="Depoimentos de alunas"
          className="mt-10 w-full h-auto rounded-xl"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
        />
      </section>

      {/* PLANOS */}
      <section id="planos" className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <SectionLabel>Investimento</SectionLabel>
          <h2
            className="mt-4 text-3xl md:text-4xl font-semibold"
            style={fontDisplay}
          >
            Escolha o seu plano
          </h2>
          <p className="mt-4 text-white/60 max-w-md mx-auto text-sm">
            Oferta por tempo limitado — últimas vagas com valor promocional.
          </p>

          {/* Temporizador de contagem regressiva */}
          <CountdownTimer />

          {/* Barra de progresso */}
          <div className="mt-10 max-w-sm mx-auto">
            <div className="flex items-center justify-between text-[10px] tracking-wider uppercase mb-2 text-white/60">
              <span>Vagas preenchidas</span>
              <span className="font-semibold text-white">86%</span>
            </div>
            <div
              className="h-1.5 w-full rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: "86%",
                  background: `linear-gradient(90deg, ${PINK}, #ff5ea1)`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <PlanCard
            title="Plano Básico"
            subtitle="Comece agora"
            price="10,00"
            href={CHECKOUT_10}
            highlight
            greenButton
            onClick={handleBasicPlanClick}
            features={[
              "Acesso ao curso completo",
              "Certificado incluso",
              "Acesso vitalício",
              "Suporte por e-mail",
            ]}
          />
          <PlanCard
            title="Plano Premium"
            subtitle="Mais completo"
            price="27,00"
            href={CHECKOUT_27}
            highlight
            greenButton
            features={[
              "Tudo do Plano Básico",
              "Guia de Precificação para Trancistas",
              "Aula Bônus: Técnicas de Tranças Nagô e Knotless",
              "Pack de Artes para Instagram da Trancista",
              "Suporte prioritário",
              "Atualizações gratuitas",
              "Comunidade VIP",
            ]}
          />
        </div>

        {/* Selos */}
        <div className="mt-12 flex flex-col items-center gap-4 pb-16">
          <div className="flex items-center justify-center gap-6 text-[11px] tracking-wider uppercase text-white/50">
            <span>🔒 Checkout seguro</span>
            <span>✓ Satisfação garantida</span>
            <span>🛡 Privacidade protegida</span>
          </div>
          <img
            src={ASSETS.selosCheckout}
            alt="Bandeiras de pagamento"
            className="max-w-2xl w-full h-auto opacity-80"
          />
        </div>

        {/* Garantia Incondicional */}
        <div className="max-w-2xl mx-auto mt-8">
          <div
            className="rounded-3xl p-10 md:p-12 text-center"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Badge de Garantia */}
            <div className="flex justify-center mb-6">
              <img
                src={ASSETS.seloGarantia}
                alt="Garantia 7 dias"
                className="w-64 h-64 md:w-80 md:h-80 object-contain"
              />
            </div>

            <h3
              className="text-2xl md:text-3xl font-semibold mb-4"
              style={fontDisplay}
            >
              Garantia Incondicional
            </h3>
            <p className="text-white/70 text-base leading-relaxed max-w-lg mx-auto">
              Teste o material sem risco por{" "}
              <span className="font-semibold" style={{ color: PINK }}>
                7 dias
              </span>
              .
            </p>
            <p className="text-white/70 text-base leading-relaxed max-w-lg mx-auto mt-2">
              Se não fizer sentido para você, devolvemos{" "}
              <span className="font-semibold text-white">
                100% do seu dinheiro
              </span>
              , sem perguntas.
            </p>
          </div>
        </div>
      </section>

      {/* Perguntas Frequentes */}
      <section className="max-w-3xl mx-auto px-6 pt-4 pb-8">
        <div className="text-center mb-12">
          <SectionLabel>Dúvidas</SectionLabel>
          <h2
            className="mt-4 text-3xl md:text-4xl font-semibold"
            style={fontDisplay}
          >
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-4">
          {/* Pergunta 1 */}
          <details
            className="group rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
            }}
          >
            <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
              <span className="text-base md:text-lg font-medium text-white">
                Como vou acessar o material?
              </span>
              <span
                className="text-2xl transition-transform group-open:rotate-180"
                style={{ color: PINK }}
              >
                ▼
              </span>
            </summary>
            <div className="px-6 pb-5 text-white/70 leading-relaxed">
              Após a confirmação do pagamento, você receberá um e-mail com o
              link de acesso à plataforma. O acesso é imediato e vitalício.
            </div>
          </details>

          {/* Pergunta 2 */}
          <details
            className="group rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
            }}
          >
            <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
              <span className="text-base md:text-lg font-medium text-white">
                Para quais idades é indicado?
              </span>
              <span
                className="text-2xl transition-transform group-open:rotate-180"
                style={{ color: PINK }}
              >
                ▼
              </span>
            </summary>
            <div className="px-6 pb-5 text-white/70 leading-relaxed">
              O curso é indicado para todas as idades, desde iniciantes até
              profissionais que desejam aprimorar suas técnicas em tranças.
            </div>
          </details>

          {/* Pergunta 3 */}
          <details
            className="group rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
            }}
          >
            <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
              <span className="text-base md:text-lg font-medium text-white">
                Preciso ser cabeleireira para fazer o curso?
              </span>
              <span
                className="text-2xl transition-transform group-open:rotate-180"
                style={{ color: PINK }}
              >
                ▼
              </span>
            </summary>
            <div className="px-6 pb-5 text-white/70 leading-relaxed">
              Não! O curso foi desenvolvido do básico ao avançado, perfeito para
              quem está começando do zero ou quer se profissionalizar.
            </div>
          </details>

          {/* Pergunta 4 */}
          <details
            className="group rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
            }}
          >
            <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
              <span className="text-base md:text-lg font-medium text-white">
                O conteúdo é completo e atualizado?
              </span>
              <span
                className="text-2xl transition-transform group-open:rotate-180"
                style={{ color: PINK }}
              >
                ▼
              </span>
            </summary>
            <div className="px-6 pb-5 text-white/70 leading-relaxed">
              Sim! O curso conta com mais de 15 módulos completos, com técnicas
              atualizadas e tendências do mercado de tranças profissionais.
            </div>
          </details>

          {/* Pergunta 5 */}
          <details
            className="group rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,20,20,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(8px)",
            }}
          >
            <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
              <span className="text-base md:text-lg font-medium text-white">
                Tem garantia?
              </span>
              <span
                className="text-2xl transition-transform group-open:rotate-180"
                style={{ color: PINK }}
              >
                ▼
              </span>
            </summary>
            <div className="px-6 pb-5 text-white/70 leading-relaxed">
              Sim! Oferecemos garantia incondicional de 7 dias. Se não gostar do
              curso, devolvemos 100% do seu dinheiro, sem perguntas.
            </div>
          </details>
        </div>

        {/* Botão CTA */}
        <div className="text-center mt-12">
          <CtaButton href="#planos">Quero começar agora</CtaButton>
        </div>
      </section>

      <footer className="border-t border-white/5 mt-10">
        <div className="max-w-5xl mx-auto px-6 py-10 text-center">
          <h3 className="text-lg font-semibold text-white mb-4" style={fontDisplay}>
            ESCOLA DE TRANÇAS PROFISSIONAIS
          </h3>
          <p className="text-xs text-white/40 leading-relaxed max-w-3xl mx-auto">
            © 2026 Escola de Tranças Profissionais. Todos os direitos reservados.
            <br />
            Material educativo desenvolvido com respeito às técnicas, tradições e práticas da arte das tranças.
            <br />
            Os resultados podem variar conforme a dedicação, prática e aperfeiçoamento de cada profissional.
          </p>
        </div>
      </footer>
    </div>
  );
}


export default App;
