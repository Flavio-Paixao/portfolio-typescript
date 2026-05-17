// @ts-nocheck
import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, Download, ExternalLink, ChevronRight, MessageCircle } from "lucide-react";

// ── SVG ICONS ──────────────────────────────────────────────────────────────
const GithubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// ── CONSTANTS ──────────────────────────────────────────────────────────────
const WA_LINK = "https://wa.me/5513974083045";

const translations = {
  pt: {
    navStack: "Stack", navArch: "Arquitetura", navProjects: "Projetos", navContact: "Contato",
    heroLabel: "// Backend Developer & AWS Cloud Engineer",
    heroBio: "Desenvolvedor backend com foco em Python, Django e infraestrutura AWS. Construo sistemas escaláveis, pipelines de CI/CD e infraestrutura como código com Terraform. Certificado AWS e em constante evolução.",
    heroContact: "Entrar em Contato", heroGithub: "GitHub", heroDownload: "Currículo", heroWhatsapp: "WhatsApp",
    awsCertified: "AWS Certified",
    stackLabel: "// Stack", stackTitle: "Ferramentas que uso no dia a dia",
    archLabel: "// Arquitetura", archTitle: "Como eu estruturo sistemas na AWS",
    projectsLabel: "// Cases & Projetos", projectsTitle: "Projetos em Produção",
    filterAll: "Todos", live: "Live", soon: "Em breve", viewLive: "Ver ao Vivo", comingSoon: "Em Breve",
    ctaLabel: "// Vamos trabalhar juntos", ctaTitle: "Tem um projeto em mente?",
    ctaSubtitle: "Estou disponível para oportunidades remotas.",
    ctaEmail: "Enviar E-mail", ctaWhatsapp: "Chamar no WhatsApp",
    footerBuilt: "Feito com AWS · Terraform · React",
    archWeb: "// web app — django + rds + s3",
    archWebDesc: "Aplicação Django com alta disponibilidade, banco PostgreSQL gerenciado e storage de arquivos desacoplado.",
    archServerless: "// serverless — lambda + api gateway",
    archServerlessDesc: "API REST serverless com escala automática, banco NoSQL e notificações — custo zero em idle.",
    archCicd: "// ci/cd — github actions + ecs",
    archCicdDesc: "Pipeline automatizado do push ao deploy em produção — zero intervenção manual.",
  },
  en: {
    navStack: "Stack", navArch: "Architecture", navProjects: "Projects", navContact: "Contact",
    heroLabel: "// Backend Developer & AWS Cloud Engineer",
    heroBio: "Backend developer focused on Python, Django and AWS infrastructure. I build scalable systems, CI/CD pipelines and infrastructure as code with Terraform. AWS Certified and continuously evolving.",
    heroContact: "Get in Touch", heroGithub: "GitHub", heroDownload: "Resume", heroWhatsapp: "WhatsApp",
    awsCertified: "AWS Certified",
    stackLabel: "// Stack", stackTitle: "Tools I use every day",
    archLabel: "// Architecture", archTitle: "How I structure systems on AWS",
    projectsLabel: "// Cases & Projects", projectsTitle: "Live Projects",
    filterAll: "All", live: "Live", soon: "Coming Soon", viewLive: "View Live", comingSoon: "Coming Soon",
    ctaLabel: "// Let's work together", ctaTitle: "Have a project in mind?",
    ctaSubtitle: "Available for remote opportunities.",
    ctaEmail: "Send Email", ctaWhatsapp: "Message on WhatsApp",
    footerBuilt: "Built with AWS · Terraform · React",
    archWeb: "// web app — django + rds + s3",
    archWebDesc: "Django application with high availability, managed PostgreSQL and decoupled file storage.",
    archServerless: "// serverless — lambda + api gateway",
    archServerlessDesc: "Serverless REST API with auto-scaling, NoSQL database and notifications — zero idle cost.",
    archCicd: "// ci/cd — github actions + ecs",
    archCicdDesc: "Automated pipeline from push to production deploy — zero manual intervention.",
  },
  es: {
    navStack: "Stack", navArch: "Arquitectura", navProjects: "Proyectos", navContact: "Contacto",
    heroLabel: "// Desarrollador Backend & AWS Cloud Engineer",
    heroBio: "Desarrollador backend enfocado en Python, Django e infraestructura AWS. Construyo sistemas escalables, pipelines CI/CD e infraestructura como código con Terraform. Certificado AWS en constante evolución.",
    heroContact: "Contactar", heroGithub: "GitHub", heroDownload: "CV", heroWhatsapp: "WhatsApp",
    awsCertified: "AWS Certificado",
    stackLabel: "// Stack", stackTitle: "Herramientas que uso cada día",
    archLabel: "// Arquitectura", archTitle: "Cómo estructuro sistemas en AWS",
    projectsLabel: "// Cases & Proyectos", projectsTitle: "Proyectos en Producción",
    filterAll: "Todos", live: "Live", soon: "Próximamente", viewLive: "Ver en Vivo", comingSoon: "Próximamente",
    ctaLabel: "// Trabajemos juntos", ctaTitle: "¿Tienes un proyecto en mente?",
    ctaSubtitle: "Disponible para oportunidades remotas.",
    ctaEmail: "Enviar E-mail", ctaWhatsapp: "Escribir en WhatsApp",
    footerBuilt: "Hecho con AWS · Terraform · React",
    archWeb: "// web app — django + rds + s3",
    archWebDesc: "Aplicación Django con alta disponibilidad, PostgreSQL gestionado y almacenamiento desacoplado.",
    archServerless: "// serverless — lambda + api gateway",
    archServerlessDesc: "API REST serverless con escala automática, NoSQL y notificaciones — costo cero en idle.",
    archCicd: "// ci/cd — github actions + ecs",
    archCicdDesc: "Pipeline automatizado del push al despliegue en producción — sin intervención manual.",
  },
};

const terminalLines = [
  { prompt: true,  text: 'terraform init -backend-config="s3://tfstate"', ok: false },
  { prompt: false, text: "✓ Provider hashicorp/aws v5.0 initialized", ok: true },
  { prompt: false, text: "✓ Backend S3 configured successfully", ok: true },
  { prompt: true,  text: "python manage.py runserver 0.0.0.0:8000", ok: false },
  { prompt: false, text: "✓ Django 4.2 · PostgreSQL connected · 12 endpoints loaded", ok: true },
  { prompt: true,  text: "aws s3 sync ./dist s3://portfolio-fpx --delete", ok: false },
  { prompt: false, text: "✓ upload: index.html → s3://portfolio-fpx/index.html", ok: true },
  { prompt: false, text: "✓ CloudFront invalidation created", ok: true },
  { prompt: true,  text: "docker build -t fpx/api:latest . && docker push", ok: false },
  { prompt: false, text: "✓ Image pushed to ECR · ECS deployment triggered", ok: true },
];

const archSections = [
  { key: "archWeb", descKey: "archWebDesc", nodes: [
    { icon: "🌐", label: "Route 53", color: "#38bdf8" },
    { icon: "🛡️", label: "CloudFront", color: "#38bdf8" },
    { icon: "🖥️", label: "EC2", color: "#f97316" },
    { icon: "🗄️", label: "RDS", color: "#22c55e" },
    { icon: "🪣", label: "S3", color: "#f97316" },
  ]},
  { key: "archServerless", descKey: "archServerlessDesc", nodes: [
    { icon: "🔌", label: "API Gateway", color: "#38bdf8" },
    { icon: "⚡", label: "Lambda", color: "#f97316" },
    { icon: "📊", label: "DynamoDB", color: "#22c55e" },
    { icon: "🔔", label: "SNS", color: "#38bdf8" },
  ]},
  { key: "archCicd", descKey: "archCicdDesc", nodes: [
    { icon: "🐙", label: "GitHub", color: "#64748b" },
    { icon: "⚙️", label: "Actions", color: "#f97316" },
    { icon: "📦", label: "ECR", color: "#38bdf8" },
    { icon: "🐳", label: "ECS", color: "#22c55e" },
  ]},
];

const projects = [
  { name: "Gerenciador de Estoque", problem: { pt: "Controle manual gera perdas", en: "Manual control causes losses", es: "El control manual genera pérdidas" }, desc: { pt: "Sistema completo de gerenciamento de estoque com Django, deploy na AWS com RDS PostgreSQL e monitoramento via CloudWatch.", en: "Complete inventory management system with Django, deployed on AWS with RDS PostgreSQL and CloudWatch monitoring.", es: "Sistema completo de gestión de inventario con Django, desplegado en AWS con RDS PostgreSQL y monitoreo via CloudWatch." }, tags: ["Django", "AWS", "Terraform"], live: true, url: "http://15.229.54.25:8000/" },
  { name: "IaC Terraform", problem: { pt: "Infraestrutura manual é difícil de reproduzir", en: "Manual infrastructure is hard to reproduce", es: "La infraestructura manual es difícil de reproducir" }, desc: { pt: "Infraestrutura completa provisionada como código com Terraform — EC2, Security Groups, VPC e variáveis de ambiente.", en: "Complete infrastructure provisioned as code with Terraform — EC2, Security Groups, VPC and environment variables.", es: "Infraestructura completa aprovisionada como código con Terraform — EC2, Security Groups, VPC y variables de entorno." }, tags: ["Terraform", "AWS", "CI/CD"], live: false, isGithub: true, url: "https://github.com/Flavio-Paixao/terraform-aws" },
  { name: "API Serverless", problem: { pt: "Backend escalável com custo zero em idle", en: "Scalable backend with zero idle cost", es: "Backend escalable con costo cero en idle" }, desc: { pt: "API REST serverless com Lambda e API Gateway integrada ao DynamoDB. Escala automaticamente sem gerenciar servidores.", en: "Serverless REST API with Lambda and API Gateway integrated with DynamoDB. Scales automatically without managing servers.", es: "API REST serverless con Lambda y API Gateway integrada con DynamoDB. Escala automáticamente sin gestionar servidores." }, tags: ["AWS", "Python"], live: true, url: "http://piadas-serveless-flavio.s3-website-sa-east-1.amazonaws.com/" },
  { name: "API de Tarefas", problem: { pt: "Gerenciamento de tarefas sem sistema próprio", en: "Task management without a proper system", es: "Gestión de tareas sin sistema propio" }, desc: { pt: "API REST completa com Django, deploy em EC2 com Gunicorn e documentação automática via Swagger.", en: "Complete REST API with Django, deployed on EC2 with Gunicorn and automatic Swagger documentation.", es: "API REST completa con Django, desplegada en EC2 con Gunicorn y documentación automática via Swagger." }, tags: ["Django", "AWS", "Python"], live: true, url: "http://15.229.17.21:8000/" },
  { name: "Portfólio Pessoal", problem: { pt: "Você está navegando nele agora", en: "You are browsing it right now", es: "Estás navegando en él ahora mismo" }, desc: { pt: "Este portfólio. Desenvolvido em React + TypeScript com animações Framer Motion, terminal animado, arquitetura AWS interativa, filtro de projetos, troca de idioma PT/EN/ES e deploy no S3 + CloudFront via GitHub Actions.", en: "This portfolio. Built with React + TypeScript featuring Framer Motion animations, animated terminal, interactive AWS architecture, project filter, PT/EN/ES language switch and deployed on S3 + CloudFront via GitHub Actions.", es: "Este portfolio. Desarrollado en React + TypeScript con animaciones Framer Motion, terminal animado, arquitectura AWS interactiva, filtro de proyectos, cambio de idioma PT/EN/ES y desplegado en S3 + CloudFront via GitHub Actions." }, tags: ["AWS", "CI/CD", "TypeScript"], live: false, isCurrentSite: true, url: "#" },
  { name: "AutoDeploy", problem: { pt: "Deploy manual é lento e arriscado", en: "Manual deploy is slow and risky", es: "El despliegue manual es lento y arriesgado" }, desc: { pt: "Aplicação Django containerizada com Docker, deployada automaticamente no ECS a cada push no GitHub. Pipeline completo com GitHub Actions, ECR, CloudWatch e infraestrutura provisionada via Terraform.", en: "Django application containerized with Docker, automatically deployed to ECS on every GitHub push. Full pipeline with GitHub Actions, ECR, CloudWatch and Terraform.", es: "Aplicación Django containerizada con Docker, desplegada automáticamente en ECS en cada push de GitHub. Pipeline completo con GitHub Actions, ECR, CloudWatch y Terraform." }, tags: ["AWS", "CI/CD", "Django", "Docker", "Terraform"], live: false, url: "#" },
];

const filterTags = ["all", "Python", "Django", "AWS", "Terraform", "TypeScript", "CI/CD"];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

function AnimatedSection({ children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
      {children}
    </motion.div>
  );
}

function SectionHeader({ label, title }) {
  return (
    <>
      <motion.p variants={fadeUp} style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: "#f97316", marginBottom: 12 }}>{label}</motion.p>
      <motion.div variants={fadeUp} style={{ height: 2, width: 48, background: "#f97316", marginBottom: 16 }} />
      <motion.h2 variants={fadeUp} style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,5vw,48px)", fontWeight: 700, color: "#e2e8f0", marginBottom: 48 }}>{title}</motion.h2>
    </>
  );
}

function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e) => {
      const el = e.target;
      setHovered(!!(el.closest("a") || el.closest("button") || el.closest(".project-card")));
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);
  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y, scale: hovered ? 1.4 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 35 }}
      style={{ position: "fixed", pointerEvents: "none", zIndex: 9999, transform: "translate(-50%,-50%)", left: 0, top: 0 }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: hovered ? 28 : 20, height: 1, background: hovered ? "#22c55e" : "#f97316", transition: "width 0.2s, background 0.2s" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 1, height: hovered ? 28 : 20, background: hovered ? "#22c55e" : "#f97316", transition: "height 0.2s, background 0.2s" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 4, height: 4, borderRadius: "50%", background: hovered ? "#22c55e" : "#f97316", transition: "background 0.2s" }} />
      <motion.div
        animate={{ width: hovered ? 32 : 0, height: hovered ? 32 : 0, opacity: hovered ? 1 : 0 }}
        style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", border: "1px solid #22c55e", borderRadius: "50%" }} />
    </motion.div>
  );
}

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; cursor: none; }
  body { background: #0a0e17; color: #e2e8f0; font-family: 'Space Mono', monospace; overflow-x: hidden; }
  a, button { cursor: none !important; pointer-events: auto !important; }
  a *, button * { pointer-events: none; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #0a0e17; }
  ::-webkit-scrollbar-thumb { background: #f97316; }

  .project-card { background: #111827; border: 1px solid #1e2d45; padding: 28px; display: flex; flex-direction: column; gap: 16px; transition: border-color 0.3s, transform 0.3s; }
  .project-card:hover { border-color: #f97316; transform: translateY(-4px); }

  .btn-primary { background: #f97316; color: #0a0e17; font-family: 'Space Mono',monospace; font-size: 13px; font-weight: 700; padding: 12px 28px; border: none; text-transform: uppercase; letter-spacing: 2px; transition: opacity 0.2s; display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
  .btn-primary:hover { opacity: 0.85; }
  .btn-outline { background: transparent; color: #f97316; border: 1px solid #f97316; font-family: 'Space Mono',monospace; font-size: 13px; font-weight: 700; padding: 12px 28px; text-transform: uppercase; letter-spacing: 2px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
  .btn-outline:hover { background: #f97316; color: #0a0e17; }
  .btn-whatsapp { background: #22c55e; color: #0a0e17; font-family: 'Space Mono',monospace; font-size: 13px; font-weight: 700; padding: 12px 28px; border: none; text-transform: uppercase; letter-spacing: 2px; transition: opacity 0.2s; display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
  .btn-whatsapp:hover { opacity: 0.85; }
  .btn-project { display: inline-flex; align-items: center; gap: 6px; font-family: 'Space Mono',monospace; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #f97316; border: 1px solid #f97316; padding: 8px 16px; transition: all 0.2s; margin-top: auto; align-self: flex-start; text-decoration: none; }
  .btn-project:hover { background: #f97316; color: #0a0e17; }
  .btn-project.disabled { opacity: 0.35; pointer-events: none; }

  .filter-btn { font-family: 'Space Mono',monospace; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 7px 16px; border: 1px solid #1e2d45; background: transparent; color: #64748b; transition: all 0.2s; }
  .filter-btn:hover { border-color: #f97316; color: #f97316; }
  .filter-btn.active { background: #f97316; color: #0a0e17; border-color: #f97316; }

  .lang-btn { font-family: 'Space Mono',monospace; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #64748b; background: transparent; border: 1px solid #1e2d45; padding: 5px 10px; transition: all 0.2s; }
  .lang-btn:hover { color: #f97316; border-color: #f97316; }
  .lang-btn.active { color: #f97316; border-color: #f97316; }

  .nav-link { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #64748b; text-decoration: none; transition: color 0.2s; }
  .nav-link:hover { color: #f97316; }

  .footer-link { font-size: 11px; color: #64748b; letter-spacing: 1px; text-transform: uppercase; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; transition: color 0.2s; }
  .footer-link:hover { color: #38bdf8; }

  .grid-bg { position: fixed; inset: 0; background-image: linear-gradient(rgba(30,45,69,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(30,45,69,0.25) 1px, transparent 1px); background-size: 48px 48px; pointer-events: none; z-index: 0; }

  .terminal { background: #0d1117; border-radius: 12px; overflow: hidden; }
  .term-bar { background: #161b22; padding: 10px 14px; display: flex; align-items: center; gap: 8px; }
  .term-dot { width: 10px; height: 10px; border-radius: 50%; }
  .term-body { padding: 20px; font-family: 'Space Mono',monospace; font-size: 13px; line-height: 2; }
  .t-prompt { color: #22c55e; margin-right: 8px; }
  .t-cmd { color: #e2e8f0; }
  .t-out-ok { color: #22c55e; padding-left: 16px; display: block; }
  .t-out { color: #4a5568; padding-left: 16px; display: block; }
  .t-cursor { display: inline-block; width: 8px; height: 15px; background: #f97316; vertical-align: -3px; animation: blink 1s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .arch-section { background: #111827; border: 1px solid #1e2d45; border-radius: 10px; padding: 20px 24px; margin-bottom: 16px; }
  .arch-section-label { font-family: 'Space Mono',monospace; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #f97316; margin-bottom: 16px; }
  .arch-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .arch-node { background: #0a0e17; border: 1px solid #1e2d45; border-radius: 8px; padding: 10px 14px; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 80px; transition: border-color 0.2s; }
  .arch-node:hover { border-color: #f97316; }
  .arch-node-icon { font-size: 20px; }
  .arch-node-label { font-family: 'Space Mono',monospace; font-size: 10px; }
  .arch-arrow { color: #1e2d45; font-size: 18px; }
  .arch-desc { font-size: 13px; color: #64748b; line-height: 1.6; border-left: 2px solid #f97316; padding-left: 12px; }

  .btn-download { background: transparent; color: #f97316; border: 1px solid #f97316; font-family: 'Space Mono',monospace; font-size: 13px; font-weight: 700; padding: 12px 20px; text-transform: uppercase; letter-spacing: 2px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; }
  .btn-download:hover { background: #f97316; color: #0a0e17; }
  .download-icon { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .download-arrow { font-size: 14px; line-height: 1; }
  .download-line { width: 12px; height: 2px; background: currentColor; }

  @media (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2,1fr) !important; } }
  @media (max-width: 768px) {
    .hero-grid { grid-template-columns: 1fr !important; }
    .hero-right { display: none !important; }
    .nav-links { display: none !important; }
    .projects-grid { grid-template-columns: 1fr !important; }
    .footer-inner { flex-direction: column; align-items: flex-start !important; }
  }
`;

export default function Portfolio() {
  const [lang, setLang] = useState("pt");
  const [filter, setFilter] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const tr = (key) => translations[lang][key] ?? key;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (visibleLines >= terminalLines.length) return;
    const t = setTimeout(() => setVisibleLines(v => v + 1), 400);
    return () => clearTimeout(t);
  }, [visibleLines]);

  const filtered = filter === "all" ? projects : projects.filter(p => p.tags.includes(filter));
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const C = {
    bg: "#0a0e17", surface: "#111827", border: "#1e2d45",
    orange: "#f97316", blue: "#38bdf8", green: "#22c55e",
    text: "#e2e8f0", muted: "#64748b"
  };

  return (
    <>
      <style>{globalCss}</style>
      <CustomCursor />
      <div className="grid-bg" />
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── NAV ── */}
        <motion.nav
          initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}
          style={{ borderBottom: `1px solid ${C.border}`, padding: "18px 0", position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(10,14,23,0.98)" : "rgba(10,14,23,0.6)", backdropFilter: "blur(16px)", transition: "background 0.4s" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 14, color: C.muted, letterSpacing: 1 }}>
              fpx<span style={{ color: C.orange }}>.dev</span>
            </span>
            <ul className="nav-links" style={{ display: "flex", gap: 28, listStyle: "none" }}>
              {[["stack", tr("navStack")], ["arch", tr("navArch")], ["projects", tr("navProjects")], ["contact", tr("navContact")]].map(([id, label]) => (
                <li key={id}><a className="nav-link" onClick={() => scrollTo(id)}>{label}</a></li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: 6 }}>
              {["pt", "en", "es"].map(l => (
                <button key={l} className={`lang-btn ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </motion.nav>

        {/* ── HERO ── */}
        <section style={{ padding: "100px 0 80px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -120, right: -120, width: 700, height: 700, background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -100, left: -100, width: 600, height: 600, background: "radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <div className="hero-grid" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
              <div>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                  style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: C.orange, marginBottom: 16 }}>
                  {tr("heroLabel")}
                </motion.p>
                <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9 }}
                  style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(40px,8vw,72px)", fontWeight: 800, color: C.text, lineHeight: 1, marginBottom: 16 }}>
                  Flávio<br /><span style={{ color: C.orange }}>Paixão.</span>
                </motion.h1>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  style={{ fontFamily: "'Space Mono',monospace", fontSize: 18, color: C.muted, marginBottom: 24, lineHeight: 1.5 }}>
                  Python · Django · <span style={{ color: C.blue }}>AWS · Terraform</span> · CI/CD
                </motion.p>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                  style={{ fontSize: 15, color: C.muted, lineHeight: 1.8, maxWidth: 560, marginBottom: 36, margin: "0 auto 36px" }}>
                  {tr("heroBio")}
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                  style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "center" }}>
                  <a href="mailto:flaviopaixao1992@gmail.com" className="btn-primary">
                    <Mail size={14} />{tr("heroContact")}
                  </a>
                  <a href={WA_LINK} target="_blank" className="btn-whatsapp">
                    <MessageCircle size={14} />{tr("heroWhatsapp")}
                  </a>
                  <a href="https://github.com/Flavio-Paixao" target="_blank" className="btn-outline">
                    <GithubIcon />{tr("heroGithub")}
                  </a>
                  <a href="#" download className="btn-download">
                    <span className="download-icon">
                      <span className="download-arrow">↓</span>
                      <span className="download-line" />
                    </span>
                    {tr("heroDownload")}
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STACK — TERMINAL ── */}
        <section id="stack" style={{ padding: "80px 0" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <AnimatedSection>
              <SectionHeader label={tr("stackLabel")} title={tr("stackTitle")} />
              <motion.div variants={fadeUp} className="terminal">
                <div className="term-bar">
                  <div className="term-dot" style={{ background: "#ff5f57" }} />
                  <div className="term-dot" style={{ background: "#febc2e" }} />
                  <div className="term-dot" style={{ background: "#28c840" }} />
                  <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: C.muted, marginLeft: 8 }}>
                    flavio@aws ~ zsh
                  </span>
                </div>
                <div className="term-body">
                  {terminalLines.slice(0, visibleLines).map((line, i) => (
                    <div key={i}>
                      {line.prompt
                        ? <span><span className="t-prompt">❯ </span><span className="t-cmd">{line.text}</span></span>
                        : <span className={line.ok ? "t-out-ok" : "t-out"}>{line.text}</span>
                      }
                    </div>
                  ))}
                  {visibleLines > 0 && (
                    <div><span className="t-prompt">❯ </span><span className="t-cursor" /></div>
                  )}
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </section>

        <div style={{ height: 1, background: C.border }} />

        {/* ── ARCHITECTURE ── */}
        <section id="arch" style={{ padding: "80px 0" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <AnimatedSection>
              <SectionHeader label={tr("archLabel")} title={tr("archTitle")} />
              <motion.div variants={stagger}>
                {archSections.map((arch, i) => (
                  <motion.div key={arch.key} variants={fadeUp} className="arch-section">
                    <p className="arch-section-label">{tr(arch.key)}</p>
                    <div className="arch-row">
                      {arch.nodes.map((node, ni) => (
                        <div key={node.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="arch-node">
                            <span className="arch-node-icon">{node.icon}</span>
                            <span className="arch-node-label" style={{ color: node.color }}>{node.label}</span>
                          </div>
                          {ni < arch.nodes.length - 1 && <span className="arch-arrow">→</span>}
                        </div>
                      ))}
                    </div>
                    <p className="arch-desc">{tr(arch.descKey)}</p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>
          </div>
        </section>

        <div style={{ height: 1, background: C.border }} />

        {/* ── PROJECTS ── */}
        <section id="projects" style={{ padding: "80px 0" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <AnimatedSection>
              <SectionHeader label={tr("projectsLabel")} title={tr("projectsTitle")} />
              <motion.div variants={fadeUp} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40, marginTop: -24 }}>
                {filterTags.map(tag => (
                  <button key={tag} className={`filter-btn ${filter === tag ? "active" : ""}`} onClick={() => setFilter(tag)}>
                    {tag === "all" ? tr("filterAll") : tag}
                  </button>
                ))}
              </motion.div>
              <AnimatePresence mode="popLayout">
                <motion.div layout className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
                  {filtered.map(p => (
                    <motion.div key={p.name} layout
                      initial={{ opacity: 0, y: 24, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35 }}
                      className="project-card">
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 600, color: C.text }}>{p.name}</h3>
                        <span style={{
                          fontSize: 10, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
                          color: p.live ? C.green : p.isCurrentSite ? C.orange : C.blue,
                          border: `1px solid ${p.live ? C.green : p.isCurrentSite ? C.orange : C.blue}`,
                          padding: "3px 8px", whiteSpace: "nowrap", fontFamily: "'Space Mono',monospace"
                        }}>
                          {p.live ? tr("live") : p.isCurrentSite ? "✦ Este site" : tr("soon")}
                        </span>
                      </div>
                      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: C.orange, fontFamily: "'Space Mono',monospace" }}>
                        // {p.problem[lang]}
                      </p>
                      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, flex: 1 }}>{p.desc[lang]}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {p.tags.map(tag => (
                          <span key={tag} style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: C.blue, border: `1px solid ${C.border}`, padding: "4px 10px", textTransform: "uppercase", letterSpacing: "1px" }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      {p.live
                        ? <a href={p.url} target="_blank" className="btn-project"><ExternalLink size={12} />{tr("viewLive")}</a>
                        : p.isCurrentSite
                          ? <span className="btn-project" style={{ color: C.orange, borderColor: C.orange, opacity: 0.7, pointerEvents: "none" }}>✦ Você está aqui</span>
                          : p.isGithub
                            ? <a href={p.url} target="_blank" className="btn-project"><ExternalLink size={12} />Ver no GitHub</a>
                            : <span className="btn-project disabled"><ChevronRight size={12} />{tr("comingSoon")}</span>
                      }
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </AnimatedSection>
          </div>
        </section>

        <div style={{ height: 1, background: C.border }} />

        {/* ── CTA ── */}
        <section id="contact" style={{ background: C.surface, padding: "80px 0", textAlign: "center" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <AnimatedSection>
              <motion.p variants={fadeUp} style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: C.orange, marginBottom: 12 }}>
                {tr("ctaLabel")}
              </motion.p>
              <motion.h2 variants={fadeUp} style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,5vw,48px)", fontWeight: 700, color: C.text, marginBottom: 16 }}>
                {tr("ctaTitle")}
              </motion.h2>
              <motion.p variants={fadeUp} style={{ fontSize: 15, color: C.muted, marginBottom: 36 }}>
                {tr("ctaSubtitle")}
              </motion.p>
              <motion.div variants={fadeUp} style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="mailto:flaviopaixao1992@gmail.com" className="btn-primary"><Mail size={14} />{tr("ctaEmail")}</a>
                <a href={WA_LINK} target="_blank" className="btn-whatsapp"><MessageCircle size={14} />{tr("ctaWhatsapp")}</a>
                <a href="https://linkedin.com/in/flaviopx" target="_blank" className="btn-outline"><LinkedinIcon />LinkedIn</a>
                <a href="https://github.com/Flavio-Paixao" target="_blank" className="btn-outline"><GithubIcon />GitHub</a>
              </motion.div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ padding: "40px 0", borderTop: `1px solid ${C.border}` }}>
          <div className="footer-inner" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: C.text }}>
              Flávio <span style={{ color: C.orange }}>Paixão</span>
            </span>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <a href="mailto:flaviopaixao1992@gmail.com" className="footer-link"><Mail size={13} />E-mail</a>
              <a href={WA_LINK} target="_blank" className="footer-link" style={{ color: C.green }}><MessageCircle size={13} />WhatsApp</a>
              <a href="https://linkedin.com/in/flaviopx" target="_blank" className="footer-link"><LinkedinIcon />LinkedIn</a>
              <a href="https://github.com/Flavio-Paixao" target="_blank" className="footer-link"><GithubIcon />GitHub</a>
            </div>
            <span style={{ fontSize: 11, color: C.border, letterSpacing: "1px" }}>{tr("footerBuilt")}</span>
          </div>
        </footer>

      </div>
    </>
  );
}
