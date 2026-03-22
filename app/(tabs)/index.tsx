import { useEffect, useRef, useState } from "react";

// ─── Static Data ────────────────────────────────────────────────────────────

const ASSURANCES = [
  {
    id: 1,
    title: "Assurance multirisque professionnelle",
    icon: "🏢",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Protection globale de votre activité professionnelle contre les risques courants.",
    details: [
      "Couverture des biens professionnels",
      "Protection contre les sinistres",
      "Adaptée aux entreprises",
    ],
    premium: "Sur devis",
  },
  {
    id: 2,
    title: "Assurance entreprise",
    icon: "🏭",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Solutions complètes pour protéger votre entreprise et ses opérations.",
    details: [
      "Protection des locaux",
      "Couverture des équipements",
      "Gestion des risques",
    ],
    premium: "Sur devis",
  },
  {
    id: 3,
    title: "Assurance transport",
    icon: "🚚",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Assurez vos marchandises durant leur transport national ou international.",
    details: [
      "Couverture des marchandises",
      "Transport sécurisé",
      "Protection contre pertes et dommages",
    ],
    premium: "Sur devis",
  },
  {
    id: 4,
    title: "Assurance corps de navires de pêche",
    icon: "🚢",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Protection spécifique pour les navires de pêche et leurs équipements.",
    details: [
      "Couverture du navire",
      "Protection maritime",
      "Adaptée aux professionnels de la pêche",
    ],
    premium: "Sur devis",
  },
  {
    id: 5,
    title: "Assurance tous risques chantier",
    icon: "🏗️",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Assurance complète pour les projets de construction et chantiers.",
    details: [
      "Protection du chantier",
      "Couverture des dommages",
      "Sécurité des travaux",
    ],
    premium: "Sur devis",
  },
  {
    id: 6,
    title: "Assurance matériels informatiques",
    icon: "💻",
    color: "#1B4F72",
    accent: "#2E86C1",
    description:
      "Protection de vos équipements informatiques contre les risques.",
    details: [
      "Couverture des équipements IT",
      "Protection contre pannes et vols",
      "Maintenance facilitée",
    ],
    premium: "Sur devis",
  },
  {
    id: 7,
    title: "Responsabilité civile Décennale",
    icon: "⚖️",
    color: "#6E2F1A",
    accent: "#E67E22",
    description:
      "Responsabilité des professionnels du bâtiment pendant 10 ans après travaux.",
    details: [
      "Couverture sur 10 ans",
      "Protection juridique",
      "Obligatoire pour construction",
    ],
    premium: "Sur devis",
  },
  {
    id: 8,
    title: "Responsabilité civile",
    icon: "🛡️",
    color: "#6E2F1A",
    accent: "#E67E22",
    description: "Protection contre les dommages causés à des tiers.",
    details: [
      "Couverture des dommages",
      "Protection financière",
      "Adaptée aux professionnels",
    ],
    premium: "Sur devis",
  },
  {
    id: 9,
    title: "Assurance santé internationale",
    icon: "🌍",
    color: "#1A6B4A",
    accent: "#27AE60",
    description:
      "Couverture santé à l’international pour vous et vos employés.",
    details: [
      "Soins à l’étranger",
      "Couverture médicale complète",
      "Assistance internationale",
    ],
    premium: "Sur devis",
  },
  {
    id: 10,
    title: "CHAMEL",
    icon: "🏥",
    color: "#1A6B4A",
    accent: "#27AE60",
    description: "Solution de couverture santé adaptée aux entreprises.",
    details: [
      "Couverture médicale",
      "Solutions collectives",
      "Adaptée aux salariés",
    ],
    premium: "Sur devis",
  },
  {
    id: 11,
    title: "Indemnité de départ à la retraite",
    icon: "💼",
    color: "#4A235A",
    accent: "#8E44AD",
    description: "Préparez les indemnités de départ de vos salariés.",
    details: [
      "Planification financière",
      "Sécurité des employés",
      "Solution entreprise",
    ],
    premium: "Sur devis",
  },
  {
    id: 12,
    title: "Assurance prévoyance",
    icon: "🧑‍⚕️",
    color: "#4A235A",
    accent: "#8E44AD",
    description:
      "Protection contre les aléas de la vie (maladie, invalidité, décès).",
    details: [
      "Couverture des risques",
      "Protection des salariés",
      "Soutien financier",
    ],
    premium: "Sur devis",
  },
  {
    id: 13,
    title: "Placements en unités de compte",
    icon: "📈",
    color: "#4A235A",
    accent: "#8E44AD",
    description: "Investissez avec des supports financiers diversifiés.",
    details: [
      "Investissements variés",
      "Potentiel de rendement",
      "Gestion flexible",
    ],
    premium: "Sur devis",
  },
  {
    id: 14,
    title: "Plan d’épargne",
    icon: "💰",
    color: "#4A235A",
    accent: "#8E44AD",
    description: "Constituez une épargne progressive pour vos projets.",
    details: [
      "Épargne flexible",
      "Objectifs à long terme",
      "Sécurité financière",
    ],
    premium: "Sur devis",
  },
  {
    id: 15,
    title: "Retraite complémentaire",
    icon: "🌅",
    color: "#4A235A",
    accent: "#8E44AD",
    description: "Complétez votre retraite avec une solution adaptée.",
    details: [
      "Revenus complémentaires",
      "Planification retraite",
      "Sécurité à long terme",
    ],
    premium: "Sur devis",
  },
];
const LOCALES = [
  {
    id: 1,
    city: "Tunis",
    address: "Assurances Maghrebia - Centre d'expertise",
    phone: "+216 71 241 000",
    hours: "Lun–Ven : 09h00 – 17h00",
    icon: "🏙️",
  },
  {
    id: 2,
    city: "Tunis",
    address: "Agence Ghazouani Nader",
    phone: "+216 71 880 346",
    hours: "Lun–Ven : 08h30 – 17h30",
    icon: "🏙️",
  },
  {
    id: 3,
    city: "Sousse",
    address: "Agence Guen Kacem",
    phone: "+216 73 226 832",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏖️",
  },
  {
    id: 4,
    city: "Sousse",
    address: "Agence Khadraoui Othman",
    phone: "+216 73 821 519",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏖️",
  },
  {
    id: 5,
    city: "Sousse",
    address: "Agence Sfar Ines Ep Kacem",
    phone: "+216 29 004 959",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏖️",
  },
  {
    id: 6,
    city: "Akouda",
    address: "Agence Nader Chniti",
    phone: "+216 98 223 400",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🌊",
  },
  {
    id: 7,
    city: "Sousse",
    address: "Agence Chaieb Mehdi",
    phone: "+216 73 203 407",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏖️",
  },
  {
    id: 8,
    city: "Sahline",
    address: "Agence Yosri Mhamdi",
    phone: "+216 58 850 004",
    hours: "Lun–Ven : 08h00 – 16h30",
    icon: "🌊",
  },
  {
    id: 9,
    city: "Ksar Hellal",
    address: "Assurances Maghrebia",
    phone: "+216 73 540 100",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🌴",
  },
  {
    id: 10,
    city: "Manouba",
    address: "Agence Baltagi Boutheina",
    phone: "+216 71 600 599",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏙️",
  },
  {
    id: 11,
    city: "Kairouan",
    address: "Agence Khadhraoui Othmen",
    phone: "+216 77 238 079",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏜️",
  },
  {
    id: 12,
    city: "Nabeul",
    address: "Bureau Assurances Maghrebia",
    phone: "+216 72 224 970",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏖️",
  },
  {
    id: 13,
    city: "Nabeul",
    address: "Agence Ghassen Chougrani",
    phone: "+216 53 490 071",
    hours: "Lun–Ven : 08h00 – 17h00",
    icon: "🏖️",
  },
  {
    id: 14,
    city: "Mourouj",
    address: "Agence Ben Arous",
    phone: "+216 71 255 226",
    hours: "Lun–Ven : 08h30 – 17h00",
    icon: "🏙️",
  },
  {
    id: 15,
    city: "La Marsa",
    address: "Agence Skanji GP9",
    phone: "+216 22 432 243",
    hours: "Lun–Ven : 08h00 – 17h00",
    icon: "🌊",
  },
];

// ─── Styles ──────────────────────────────────────────────────────────────────

const S = {
  // App shell
  app: {
    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
    background: "#F5F0EB",
    minHeight: "100vh",
    maxWidth: 430,
    margin: "0 auto",
    position: "relative",
    boxShadow: "0 0 60px rgba(0,0,0,.18)",
    overflowX: "hidden",
  },

  // Navbar
  navbar: {
    background: "linear-gradient(135deg, #0D1B2A 0%, #1B2B3C 100%)",
    padding: "0 16px",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 20px rgba(0,0,0,.35)",
  },
  navTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 58,
  },
  navLogo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  navLogoIcon: {
    width: 34,
    height: 34,
    background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
  },
  navLogoText: {
    color: "#E8C97A",
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: 0.5,
    fontFamily: "'Cormorant Garamond', serif",
  },
  navLogoSub: {
    color: "#8FA8C0",
    fontSize: 9,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginTop: -2,
  },
  navMenuRow: {
    display: "flex",
    gap: 4,
    paddingBottom: 10,
    overflowX: "auto",
  },
  navBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "6px 12px",
    borderRadius: 20,
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12,
    fontFamily: "'Cormorant Garamond', serif",
    fontWeight: 600,
    letterSpacing: 0.3,
    whiteSpace: "nowrap",
    transition: "all .2s",
  },
  navBtnActive: {
    background: "rgba(201,168,76,.15)",
    color: "#E8C97A",
  },
  navBtnInactive: {
    color: "#9AB3C8",
  },
  navBtnChevron: {
    fontSize: 8,
    transition: "transform .3s",
    display: "inline-block",
  },

  // Dropdown
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    background: "#0D1B2A",
    zIndex: 200,
    overflow: "hidden",
    borderBottom: "1px solid rgba(201,168,76,.2)",
    boxShadow: "0 12px 40px rgba(0,0,0,.5)",
    transition: "max-height .35s cubic-bezier(.4,0,.2,1), opacity .25s",
  },
  dropItem: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "14px 20px",
    cursor: "pointer",
    borderBottom: "1px solid rgba(255,255,255,.04)",
    transition: "background .15s",
  },
  dropItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  },
  dropItemTitle: {
    color: "#E8E0D0",
    fontSize: 14,
    fontWeight: 600,
    fontFamily: "'Cormorant Garamond', serif",
  },
  dropItemSub: {
    color: "#6A8499",
    fontSize: 11,
    marginTop: 1,
    fontFamily: "system-ui, sans-serif",
  },

  // Hero
  hero: {
    background:
      "linear-gradient(160deg, #0D1B2A 0%, #1B3A5C 55%, #2E6B9E 100%)",
    padding: "36px 20px 44px",
    position: "relative",
    overflow: "hidden",
  },
  heroOrb1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(201,168,76,.12) 0%, transparent 70%)",
    top: -60,
    right: -60,
  },
  heroOrb2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(46,107,158,.3) 0%, transparent 70%)",
    bottom: -30,
    left: -30,
  },
  heroEyebrow: {
    color: "#C9A84C",
    fontSize: 10,
    letterSpacing: 3,
    textTransform: "uppercase",
    fontFamily: "system-ui, sans-serif",
    marginBottom: 8,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: 700,
    lineHeight: 1.2,
    marginBottom: 10,
  },
  heroSub: {
    color: "#8FB8D8",
    fontSize: 13,
    lineHeight: 1.6,
    fontFamily: "system-ui, sans-serif",
    maxWidth: 300,
  },
  heroBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    marginTop: 20,
    background: "rgba(201,168,76,.15)",
    border: "1px solid rgba(201,168,76,.3)",
    borderRadius: 20,
    padding: "6px 14px",
    color: "#E8C97A",
    fontSize: 11,
    fontFamily: "system-ui, sans-serif",
  },

  // Section
  section: {
    padding: "24px 16px",
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 700,
    color: "#0D1B2A",
    marginBottom: 4,
    fontFamily: "'Cormorant Garamond', serif",
  },
  sectionSub: {
    color: "#8A9BAD",
    fontSize: 12,
    marginBottom: 18,
    fontFamily: "system-ui, sans-serif",
    letterSpacing: 0.3,
  },
  divider: {
    width: 36,
    height: 2,
    background: "linear-gradient(90deg, #C9A84C, transparent)",
    marginBottom: 18,
  },

  // Cards
  card: {
    background: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 14,
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,.07)",
    cursor: "pointer",
    transition: "transform .15s, box-shadow .15s",
  },
  cardHeader: {
    padding: "18px 18px 14px",
    display: "flex",
    alignItems: "flex-start",
    gap: 14,
  },
  cardIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: "#0D1B2A",
    lineHeight: 1.3,
    fontFamily: "'Cormorant Garamond', serif",
  },
  cardPremium: {
    fontSize: 11,
    marginTop: 3,
    fontFamily: "system-ui, sans-serif",
    fontWeight: 600,
  },
  cardDesc: {
    padding: "0 18px 16px",
    color: "#5A6E80",
    fontSize: 12.5,
    lineHeight: 1.6,
    fontFamily: "system-ui, sans-serif",
  },
  cardFooter: {
    borderTop: "1px solid #F0ECE6",
    padding: "12px 18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardCta: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    fontFamily: "system-ui, sans-serif",
  },
  cardArrow: {
    fontSize: 18,
    opacity: 0.6,
  },

  // Detail Screen
  detailHero: {
    padding: "40px 20px 30px",
    position: "relative",
  },
  detailIconLarge: {
    width: 72,
    height: 72,
    borderRadius: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 36,
    marginBottom: 16,
    boxShadow: "0 8px 30px rgba(0,0,0,.2)",
  },
  detailTitle: {
    color: "#FFF",
    fontSize: 26,
    fontWeight: 700,
    fontFamily: "'Cormorant Garamond', serif",
    lineHeight: 1.2,
    marginBottom: 6,
  },
  detailPremium: {
    color: "#E8C97A",
    fontSize: 13,
    fontFamily: "system-ui, sans-serif",
    fontWeight: 600,
  },
  detailBody: {
    background: "#F5F0EB",
    borderRadius: "20px 20px 0 0",
    padding: "24px 20px",
    marginTop: -10,
    minHeight: "60vh",
  },
  detailDescCard: {
    background: "#FFF",
    borderRadius: 14,
    padding: "16px 18px",
    marginBottom: 18,
    boxShadow: "0 2px 10px rgba(0,0,0,.05)",
  },
  detailDescText: {
    color: "#3A4F60",
    fontSize: 13.5,
    lineHeight: 1.7,
    fontFamily: "system-ui, sans-serif",
  },
  benefitItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 0",
    borderBottom: "1px solid #F0ECE6",
  },
  benefitDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    flexShrink: 0,
  },
  benefitText: {
    fontSize: 13,
    color: "#2C3E50",
    fontFamily: "system-ui, sans-serif",
  },
  ctaButton: {
    width: "100%",
    padding: "16px",
    borderRadius: 14,
    border: "none",
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    fontFamily: "system-ui, sans-serif",
    cursor: "pointer",
    marginTop: 24,
    transition: "opacity .2s",
  },

  // Locale Card
  localeCard: {
    background: "#FFFFFF",
    borderRadius: 16,
    padding: "16px 18px",
    marginBottom: 12,
    boxShadow: "0 3px 14px rgba(0,0,0,.06)",
    display: "flex",
    gap: 14,
    alignItems: "flex-start",
  },
  localeIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: "linear-gradient(135deg, #0D1B2A, #1B3A5C)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    flexShrink: 0,
  },
  localeCity: {
    fontSize: 15,
    fontWeight: 700,
    color: "#0D1B2A",
    fontFamily: "'Cormorant Garamond', serif",
  },
  localeDetail: {
    fontSize: 11.5,
    color: "#6A7F8E",
    fontFamily: "system-ui, sans-serif",
    marginTop: 3,
    lineHeight: 1.5,
  },
  localePhone: {
    fontSize: 12,
    color: "#2E86C1",
    fontFamily: "system-ui, sans-serif",
    fontWeight: 600,
    marginTop: 4,
  },

  // Contact
  contactCard: {
    background: "linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 100%)",
    borderRadius: 20,
    padding: "28px 22px",
    margin: "0 0 20px",
    position: "relative",
    overflow: "hidden",
  },
  contactOrb: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(201,168,76,.1) 0%, transparent 70%)",
    top: -40,
    right: -40,
  },
  contactTitle: {
    color: "#E8C97A",
    fontSize: 20,
    fontWeight: 700,
    fontFamily: "'Cormorant Garamond', serif",
    marginBottom: 6,
  },
  contactSub: {
    color: "#8FB8D8",
    fontSize: 12,
    fontFamily: "system-ui, sans-serif",
    lineHeight: 1.5,
    marginBottom: 20,
  },
  contactRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  contactRowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: "rgba(201,168,76,.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
  },
  contactRowText: {
    color: "#D0DFEC",
    fontSize: 13,
    fontFamily: "system-ui, sans-serif",
  },
  contactRowLabel: {
    color: "#6A8499",
    fontSize: 10,
    fontFamily: "system-ui, sans-serif",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  contactBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
    border: "none",
    borderRadius: 12,
    color: "#0D1B2A",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 0.5,
    cursor: "pointer",
    fontFamily: "system-ui, sans-serif",
    marginTop: 8,
  },

  // Back btn
  backBtn: {
    background: "rgba(255,255,255,.15)",
    border: "none",
    borderRadius: 10,
    padding: "8px 12px",
    color: "#FFF",
    fontSize: 13,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
    fontFamily: "system-ui, sans-serif",
  },

  // Tab bar
  tabBar: {
    position: "sticky",
    bottom: 0,
    background: "#0D1B2A",
    display: "flex",
    borderTop: "1px solid rgba(201,168,76,.15)",
    zIndex: 50,
  },
  tabItem: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "10px 0",
    cursor: "pointer",
    background: "none",
    border: "none",
    gap: 3,
    transition: "opacity .2s",
  },
  tabIcon: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 9,
    letterSpacing: 1,
    textTransform: "uppercase",
    fontFamily: "system-ui, sans-serif",
  },
};

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar({ onNavigate, activeTab }) {
  const [openMenu, setOpenMenu] = useState(null);

  const menus = [
    {
      key: "assurances",
      label: "Assurances",
      items: ASSURANCES.map((a) => ({
        id: a.id,
        icon: a.icon,
        color: a.accent,
        title: a.title,
        sub: a.premium,
      })),
    },
    {
      key: "locales",
      label: "Nos Agences",
      items: LOCALES.map((l) => ({
        id: l.id,
        icon: l.icon,
        color: "#2E86C1",
        title: l.city,
        sub: l.address.slice(0, 32) + "…",
      })),
    },
    {
      key: "contact",
      label: "Contact",
      items: [],
    },
  ];

  const handleMenuClick = (key) => {
    if (key === "contact") {
      setOpenMenu(null);
      onNavigate("contact");
    } else {
      setOpenMenu(openMenu === key ? null : key);
    }
  };

  const handleItemClick = (menuKey, item) => {
    setOpenMenu(null);
    if (menuKey === "assurances") {
      const assurance = ASSURANCES.find((a) => a.id === item.id);
      onNavigate("detail", assurance);
    } else if (menuKey === "locales") {
      onNavigate("locales");
    }
  };

  const currentMenu = menus.find((m) => m.key === openMenu);

  return (
    <div style={S.navbar}>
      <div style={S.navTop}>
        <div style={S.navLogo}>
          <div style={S.navLogoIcon}>🛡️</div>
          <div>
            <div style={S.navLogoText}>VieAssure</div>
            <div style={S.navLogoSub}>Assurance de Vie</div>
          </div>
        </div>
        <button
          onClick={() => onNavigate("home")}
          style={{ ...S.navBtn, ...S.navBtnInactive, padding: "6px 10px" }}
        >
          🏠
        </button>
      </div>

      <div style={{ ...S.navMenuRow, scrollbarWidth: "none" }}>
        {menus.map((m) => (
          <button
            key={m.key}
            onClick={() => handleMenuClick(m.key)}
            style={{
              ...S.navBtn,
              ...(openMenu === m.key ? S.navBtnActive : S.navBtnInactive),
            }}
          >
            {m.label}
            {m.items.length > 0 && (
              <span
                style={{
                  ...S.navBtnChevron,
                  transform: openMenu === m.key ? "rotate(180deg)" : "none",
                }}
              >
                ▾
              </span>
            )}
          </button>
        ))}
      </div>

      {openMenu && currentMenu && currentMenu.items.length > 0 && (
        <div
          style={{
            ...S.dropdown,
            maxHeight: openMenu ? 400 : 0,
            opacity: openMenu ? 1 : 0,
          }}
        >
          {currentMenu.items.map((item) => (
            <div
              key={item.id}
              style={S.dropItem}
              onClick={() => handleItemClick(openMenu, item)}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(255,255,255,.04)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <div
                style={{
                  ...S.dropItemIcon,
                  background: item.color + "22",
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={S.dropItemTitle}>{item.title}</div>
                <div style={S.dropItemSub}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Home Screen ─────────────────────────────────────────────────────────────

function HomeScreen({ onNavigate }) {
  return (
    <div>
      {/* Hero */}
      <div style={S.hero}>
        <div style={S.heroOrb1} />
        <div style={S.heroOrb2} />
        <div style={{ position: "relative" }}>
          <div style={S.heroEyebrow}>Votre sécurité, notre mission</div>
          <div style={S.heroTitle}>
            L'assurance vie
            <br />
            sur mesure pour vous
          </div>
          <div style={S.heroSub}>
            Des solutions personnalisées pour protéger ce qui vous est le plus
            précieux, aujourd'hui et demain.
          </div>
          <div style={S.heroBadge}>
            <span>⭐</span>
            <span>Certifié ISO 20000 · Depuis 1998</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div style={S.section}>
        <div style={S.sectionTitle}>Nos Produits</div>
        <div style={S.sectionSub}>CHOISISSEZ VOTRE COUVERTURE IDÉALE</div>
        <div style={S.divider} />

        {ASSURANCES.map((a) => (
          <div
            key={a.id}
            style={S.card}
            onClick={() => onNavigate("detail", a)}
            onMouseDown={(e) =>
              (e.currentTarget.style.transform = "scale(.98)")
            }
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={S.cardHeader}>
              <div
                style={{
                  ...S.cardIconWrap,
                  background: a.color + "18",
                  border: `1.5px solid ${a.accent}30`,
                }}
              >
                {a.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={S.cardTitle}>{a.title}</div>
                <div style={{ ...S.cardPremium, color: a.accent }}>
                  {a.premium}
                </div>
              </div>
            </div>
            <div style={S.cardDesc}>{a.description}</div>
            <div style={S.cardFooter}>
              <span style={{ ...S.cardCta, color: a.accent }}>
                En savoir plus
              </span>
              <span style={S.cardArrow}>›</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Contact Banner */}
      <div style={{ padding: "0 16px 24px" }}>
        <div
          style={{
            background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
            borderRadius: 16,
            padding: "18px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
          onClick={() => onNavigate("contact")}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#0D1B2A",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Besoin de conseils ?
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#3A2E00",
                fontFamily: "system-ui",
                marginTop: 2,
              }}
            >
              Contactez un expert maintenant
            </div>
          </div>
          <span style={{ fontSize: 28 }}>📞</span>
        </div>
      </div>
    </div>
  );
}

// ─── Detail Screen ────────────────────────────────────────────────────────────

function DetailScreen({ assurance, onBack }) {
  return (
    <div>
      <div
        style={{
          ...S.detailHero,
          background: `linear-gradient(160deg, ${assurance.color} 0%, ${assurance.accent} 100%)`,
        }}
      >
        <button style={S.backBtn} onClick={onBack}>
          ← Retour
        </button>
        <div
          style={{
            ...S.detailIconLarge,
            background: "rgba(255,255,255,.15)",
            backdropFilter: "blur(10px)",
          }}
        >
          {assurance.icon}
        </div>
        <div style={S.detailTitle}>{assurance.title}</div>
        <div style={S.detailPremium}>{assurance.premium}</div>
      </div>

      <div style={S.detailBody}>
        <div style={S.detailDescCard}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#0D1B2A",
              marginBottom: 8,
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Description
          </div>
          <div style={S.detailDescText}>{assurance.description}</div>
        </div>

        <div style={S.sectionTitle}>Avantages Clés</div>
        <div style={{ ...S.divider, marginTop: 6 }} />

        <div
          style={{
            background: "#FFF",
            borderRadius: 14,
            padding: "4px 16px",
            boxShadow: "0 2px 10px rgba(0,0,0,.05)",
          }}
        >
          {assurance.details.map((d, i) => (
            <div key={i} style={S.benefitItem}>
              <div
                style={{
                  ...S.benefitDot,
                  background: assurance.accent,
                }}
              />
              <span style={S.benefitText}>{d}</span>
            </div>
          ))}
        </div>

        <button
          style={{
            ...S.ctaButton,
            background: `linear-gradient(135deg, ${assurance.color}, ${assurance.accent})`,
            color: "#FFF",
          }}
        >
          Souscrire Maintenant
        </button>

        <button
          style={{
            ...S.ctaButton,
            background: "transparent",
            border: `1.5px solid ${assurance.accent}`,
            color: assurance.accent,
            marginTop: 10,
          }}
        >
          Simuler Mon Devis
        </button>
      </div>
    </div>
  );
}

// ─── Locales Screen ───────────────────────────────────────────────────────────

function LocalesScreen({ onBack }) {
  return (
    <div style={S.section}>
      <button
        style={{ ...S.backBtn, background: "#0D1B2A", marginBottom: 16 }}
        onClick={onBack}
      >
        ← Retour
      </button>
      <div style={S.sectionTitle}>Nos Agences</div>
      <div style={S.sectionSub}>TROUVEZ L'AGENCE LA PLUS PROCHE</div>
      <div style={S.divider} />

      {LOCALES.map((l) => (
        <div key={l.id} style={S.localeCard}>
          <div style={S.localeIconWrap}>{l.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={S.localeCity}>{l.city}</div>
            <div style={S.localeDetail}>{l.address}</div>
            <div style={S.localeDetail}>{l.hours}</div>
            <div style={S.localePhone}>{l.phone}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Contact Screen ───────────────────────────────────────────────────────────

function ContactScreen({ onBack }) {
  return (
    <div style={S.section}>
      <button
        style={{ ...S.backBtn, background: "#0D1B2A", marginBottom: 16 }}
        onClick={onBack}
      >
        ← Retour
      </button>

      <div style={S.contactCard}>
        <div style={S.contactOrb} />
        <div style={{ position: "relative" }}>
          <div style={S.contactTitle}>Contactez-Nous</div>
          <div style={S.contactSub}>
            Notre équipe d'experts est disponible pour répondre à toutes vos
            questions sur nos produits d'assurance.
          </div>

          {[
            { icon: "📞", label: "Téléphone", value: "+216 71 000 000" },
            { icon: "📧", label: "Email", value: "contact@vieassure.tn" },
            {
              icon: "🕐",
              label: "Horaires",
              value: "Lun–Ven : 08h30 – 17h30",
            },
            { icon: "📍", label: "Siège Social", value: "Tunis, Tunisie" },
          ].map((r, i) => (
            <div key={i} style={S.contactRow}>
              <div style={S.contactRowIcon}>{r.icon}</div>
              <div>
                <div style={S.contactRowLabel}>{r.label}</div>
                <div style={S.contactRowText}>{r.value}</div>
              </div>
            </div>
          ))}

          <button style={S.contactBtn}>📞 Appeler Maintenant</button>
        </div>
      </div>

      {/* Form */}
      <div
        style={{
          background: "#FFF",
          borderRadius: 18,
          padding: "22px 18px",
          boxShadow: "0 4px 20px rgba(0,0,0,.07)",
        }}
      >
        <div
          style={{
            ...S.sectionTitle,
            marginBottom: 16,
            fontSize: 17,
          }}
        >
          Envoyer un Message
        </div>

        {[
          { label: "Nom complet", placeholder: "Votre nom", type: "text" },
          { label: "Email", placeholder: "votre@email.com", type: "email" },
          { label: "Téléphone", placeholder: "+216 XX XXX XXX", type: "tel" },
        ].map((f, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <div
              style={{
                fontSize: 11,
                color: "#5A6E80",
                marginBottom: 5,
                fontFamily: "system-ui",
                letterSpacing: 0.5,
              }}
            >
              {f.label}
            </div>
            <input
              type={f.type}
              placeholder={f.placeholder}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 10,
                border: "1.5px solid #E8E4DF",
                fontSize: 13,
                fontFamily: "system-ui",
                color: "#0D1B2A",
                background: "#FAFAF8",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        ))}

        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              fontSize: 11,
              color: "#5A6E80",
              marginBottom: 5,
              fontFamily: "system-ui",
              letterSpacing: 0.5,
            }}
          >
            Message
          </div>
          <textarea
            placeholder="Comment pouvons-nous vous aider ?"
            rows={4}
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 10,
              border: "1.5px solid #E8E4DF",
              fontSize: 13,
              fontFamily: "system-ui",
              color: "#0D1B2A",
              background: "#FAFAF8",
              outline: "none",
              resize: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        <button
          style={{
            width: "100%",
            padding: 14,
            background: "linear-gradient(135deg, #0D1B2A, #1B3A5C)",
            border: "none",
            borderRadius: 12,
            color: "#E8C97A",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "system-ui",
            letterSpacing: 0.5,
          }}
        >
          Envoyer le Message ✉️
        </button>
      </div>
    </div>
  );
}

// ─── Tab Bar ──────────────────────────────────────────────────────────────────

function TabBar({ active, onNavigate }) {
  const tabs = [
    { key: "home", icon: "🏠", label: "Accueil" },
    { key: "assurances", icon: "🛡️", label: "Produits" },
    { key: "locales", icon: "📍", label: "Agences" },
    { key: "contact", icon: "📞", label: "Contact" },
  ];

  return (
    <div style={S.tabBar}>
      {tabs.map((t) => (
        <button
          key={t.key}
          style={{
            ...S.tabItem,
            opacity: active === t.key ? 1 : 0.45,
          }}
          onClick={() => onNavigate(t.key)}
        >
          <span style={S.tabIcon}>{t.icon}</span>
          <span
            style={{
              ...S.tabLabel,
              color: active === t.key ? "#E8C97A" : "#6A8499",
            }}
          >
            {t.label}
          </span>
        </button>
      ))}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedAssurance, setSelectedAssurance] = useState(null);
  const scrollRef = useRef(null);

  const navigate = (dest, data) => {
    if (dest === "detail" && data) {
      setSelectedAssurance(data);
      setScreen("detail");
    } else if (dest === "assurances") {
      setScreen("home");
    } else {
      setScreen(dest);
    }
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  const activeTab =
    screen === "detail" ? "assurances" : screen === "home" ? "home" : screen;

  useEffect(() => {
    // Load font
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={S.app} ref={scrollRef}>
      <Navbar onNavigate={navigate} activeTab={activeTab} />

      <div style={{ overflowY: "auto" }}>
        {screen === "home" && <HomeScreen onNavigate={navigate} />}
        {screen === "detail" && selectedAssurance && (
          <DetailScreen
            assurance={selectedAssurance}
            onBack={() => navigate("home")}
          />
        )}
        {screen === "locales" && (
          <LocalesScreen onBack={() => navigate("home")} />
        )}
        {screen === "contact" && (
          <ContactScreen onBack={() => navigate("home")} />
        )}
      </div>

      <TabBar active={activeTab} onNavigate={navigate} />
    </div>
  );
}
