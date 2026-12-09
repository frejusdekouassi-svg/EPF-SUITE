const { useState, useMemo } = React;

// ----------------------------------------------------------------------------
// ICÔNES SVG LÉGÈRES (Remplacement autonome de lucide-react en mode script)
// ----------------------------------------------------------------------------
const makeIcon = (paths, defaultClass = 'w-4 h-4') =>
  function Icon({ className = defaultClass, ...props }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...props}
      >
        {paths}
      </svg>
    );
  };

const CheckCircle2 = makeIcon([
  <circle key="c" cx="12" cy="12" r="10" />,
  <path key="p" d="m9 12 2 2 4-4" />,
]);
const Clock = makeIcon([
  <circle key="c" cx="12" cy="12" r="10" />,
  <polyline key="p" points="12 6 12 12 16 14" />,
]);
const Phone = makeIcon([
  <path key="p" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
]);
const MessageSquare = makeIcon([
  <path key="p" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
]);
const Mail = makeIcon([
  <rect key="r" width="20" height="16" x="2" y="4" rx="2" />,
  <path key="p" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />,
]);
const MapPin = makeIcon([
  <path key="p" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />,
  <circle key="c" cx="12" cy="10" r="3" />,
]);
const ArrowRight = makeIcon([
  <path key="l" d="M5 12h14" />,
  <path key="h" d="m12 5 7 7-7 7" />,
]);
const ArrowLeft = makeIcon([
  <path key="l" d="M19 12H5" />,
  <path key="h" d="m12 19-7-7 7-7" />,
]);
const Download = makeIcon([
  <path key="d" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />,
  <polyline key="a" points="7 10 12 15 17 10" />,
  <line key="l" x1="12" x2="12" y1="15" y2="3" />,
]);
const Send = makeIcon([
  <path key="p" d="m22 2-7 20-4-9-9-4Z" />,
  <path key="l" d="M22 2 11 13" />,
]);
const AlertTriangle = makeIcon([
  <path key="t" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />,
  <path key="l1" d="M12 9v4" />,
  <path key="l2" d="M12 17h.01" />,
]);
const Briefcase = makeIcon([
  <rect key="r" width="20" height="14" x="2" y="7" rx="2" ry="2" />,
  <path key="p" d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />,
]);
const GraduationCap = makeIcon([
  <path key="c" d="M22 10v6M2 10l10-5 10 5-10 5z" />,
  <path key="b" d="M6 12v5c3 3 9 3 12 0v-5" />,
]);
const Sprout = makeIcon([
  <path key="s" d="M7 20h10" />,
  <path key="v" d="M10 20c5.5-2.5.8-6.4 3-10" />,
  <path key="l1" d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />,
  <path key="l2" d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />,
]);
const Calculator = makeIcon([
  <rect key="r" width="16" height="20" x="4" y="2" rx="2" />,
  <line key="l1" x1="8" x2="16" y1="6" y2="6" />,
  <line key="l2" x1="16" x2="16" y1="14" y2="18" />,
  <path key="p" d="M16 10h.01" />,
  <path key="p2" d="M12 10h.01" />,
  <path key="p3" d="M8 10h.01" />,
  <path key="p4" d="M12 14h.01" />,
  <path key="p5" d="M8 14h.01" />,
  <path key="p6" d="M12 18h.01" />,
  <path key="p7" d="M8 18h.01" />,
]);
const ChevronRight = makeIcon([<path key="p" d="m9 18 6-6-6-6" />]);
const ChevronDown = makeIcon([<path key="p" d="m6 9 6 6 6-6" />]);
const Menu = makeIcon([
  <line key="1" x1="4" x2="20" y1="12" y2="12" />,
  <line key="2" x1="4" x2="20" y1="6" y2="6" />,
  <line key="3" x1="4" x2="20" y1="18" y2="18" />,
]);
const X = makeIcon([
  <path key="1" d="M18 6 6 18" />,
  <path key="2" d="m6 6 12 12" />,
]);
const Smartphone = makeIcon([
  <rect key="r" width="14" height="20" x="5" y="2" rx="2" ry="2" />,
  <path key="p" d="M12 18h.01" />,
]);
const Copy = makeIcon([
  <rect key="r" width="14" height="14" x="8" y="8" rx="2" ry="2" />,
  <path key="p" d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />,
]);
const Check = makeIcon([<path key="p" d="M20 6 9 17l-5-5" />]);
const FolderOpen = makeIcon([
  <path key="p" d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />,
]);
const ShieldCheck = makeIcon([
  <path key="s" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />,
  <path key="c" d="m9 12 2 2 4-4" />,
]);
const FolderTree = makeIcon([
  <path key="1" d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />,
  <path key="2" d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />,
  <path key="3" d="M3 5a2 2 0 0 0 2 2h3" />,
  <path key="4" d="M3 3v13a2 2 0 0 0 2 2h3" />,
]);
const Lock = makeIcon([
  <rect key="r" width="18" height="11" x="3" y="11" rx="2" ry="2" />,
  <path key="p" d="M7 11V7a5 5 0 0 1 10 0v4" />,
]);
const Unlock = makeIcon([
  <rect key="r" width="18" height="11" x="3" y="11" rx="2" ry="2" />,
  <path key="p" d="M7 11V7a5 5 0 0 1 9.9-1" />,
]);

// ----------------------------------------------------------------------------
// 1. CONSTANTES MÉTIER, TEMPLATES DE JALONS & DONNÉES DE RÉFÉRENCE
// ----------------------------------------------------------------------------

const DOMAINES = [
  {
    id: 'management',
    nom: 'Conseil en Management',
    icon: Briefcase,
    description:
      'Structuration organisationnelle, gouvernance, stratégie d’entreprise, conduite du changement et optimisation des processus opérationnels.',
    points: ['Plan stratégique & Gouvernance', 'Organisation & Fiches de poste', 'Performance opérationnelle'],
  },
  {
    id: 'finance',
    nom: 'Finance-Comptabilité',
    icon: Calculator,
    description:
      'Audit comptable et financier, contrôle de gestion, élaboration de business plans bancables, restructuration financière et conformité SYSCOHADA.',
    points: ['Audit & Révision SYSCOHADA', 'Business Plan & Levée de fonds', 'Contrôle de gestion & Trésorerie'],
  },
  {
    id: 'formation',
    nom: 'Ingénierie de Formation',
    icon: GraduationCap,
    description:
      'Diagnostic des compétences, conception de plans de formation sur mesure, séminaires exécutifs et renforcement des capacités des équipes.',
    points: ['Plan de formation annuel', 'Séminaires & Coaching dirigeant', 'Ingénierie pédagogique'],
  },
  {
    id: 'agropastorale',
    nom: 'Agro-Pastorale',
    icon: Sprout,
    description:
      'Études de faisabilité agricole et d’élevage, structuration de coopératives, chaînes de valeur agro-industrielles et gestion d’exploitations.',
    points: ['Faisabilité agro-industrielle', 'Structuration de coopératives', 'Pilotage d’exploitation'],
  },
];

const TEMPLATES_JALONS_PAR_DOMAINE = {
  'Conseil en Management': [
    { ordre: 1, titre: 'Cadrage stratégique & Revue gouvernance', description: 'Analyse des statuts, organigrammes et entretiens de direction.', statut: 'En cours', date_cible: '2027-01-10' },
    { ordre: 2, titre: 'Cartographie des processus & Fiches de poste', description: 'Identification des goulots d’étranglement et clarification des responsabilités.', statut: 'À venir', date_cible: '2027-01-25' },
    { ordre: 3, titre: 'Conduite du changement & Pilotage KPI', description: 'Déploiement des indicateurs de performance et accompagnement des équipes.', statut: 'À venir', date_cible: '2027-02-10' },
    { ordre: 4, titre: 'Restitution & Manuel d’organisation', description: 'Remise du référentiel consolidé et plan de suivi à 90 jours.', statut: 'À venir', date_cible: '2027-02-20' },
  ],
  'Finance-Comptabilité': [
    { ordre: 1, titre: 'Collecte des balances & Revue SYSCOHADA', description: 'Contrôle des pièces justificatives, rapprochements et conformité comptable.', statut: 'En cours', date_cible: '2027-01-12' },
    { ordre: 2, titre: 'Diagnostic trésorerie & Contrôle interne', description: 'Analyse des créances, dettes et points de vulnérabilité financière.', statut: 'À venir', date_cible: '2027-01-26' },
    { ordre: 3, titre: 'Modélisation financière & Tableaux de bord', description: 'Construction des prévisions, ratios de rentabilité et suivi budgétaire.', statut: 'À venir', date_cible: '2027-02-12' },
    { ordre: 4, titre: 'Rapport d’audit & Recommandations bancaires', description: 'Présentation finale et dossier structuré pour partenaires financiers.', statut: 'À venir', date_cible: '2027-02-22' },
  ],
  'Ingénierie de Formation': [
    { ordre: 1, titre: 'Diagnostic des compétences (Bloom & Terrain)', description: 'Évaluation des besoins réels des agents et identification des écarts.', statut: 'En cours', date_cible: '2027-01-09' },
    { ordre: 2, titre: 'Conception ingénierie pédagogique & Syllabus', description: 'Structuration des modules, cas pratiques locaux et supports de cours.', statut: 'À venir', date_cible: '2027-01-22' },
    { ordre: 3, titre: 'Animation des sessions & Mise en situation', description: 'Déploiement des ateliers pratiques et suivi d’appropriation.', statut: 'À venir', date_cible: '2027-02-08' },
    { ordre: 4, titre: 'Évaluation des acquis & Bilan de transfert', description: 'Mesure de l’impact opérationnel et remise des attestations/rapports.', statut: 'À venir', date_cible: '2027-02-18' },
  ],
  'Agro-Pastorale': [
    { ordre: 1, titre: 'Visite de site, sols & Ressources locales', description: 'Diagnostic géographique, accès eau/intrants et structuration des acteurs.', statut: 'En cours', date_cible: '2027-01-11' },
    { ordre: 2, titre: 'Étude technico-économique & Filière', description: 'Dimensionnement des unités, itinéraires techniques et débouchés.', statut: 'À venir', date_cible: '2027-01-28' },
    { ordre: 3, titre: 'Compte d’exploitation & Plan de financement', description: 'Simulation des cycles de production, charges et flux de trésorerie.', statut: 'À venir', date_cible: '2027-02-14' },
    { ordre: 4, titre: 'Remise du Business Plan & Accompagnement', description: 'Finalisation du dossier de projet et feuille de route d’exécution.', statut: 'À venir', date_cible: '2027-02-25' },
  ],
};

const OFFRES_PHARES = [
  {
    id: 'diag-48h',
    titre: 'Diagnostic Express 48h',
    badge: 'Intervention Rapide',
    description:
      'Une immersion ciblée de 48 heures au sein de votre structure pour identifier les goulots d’étranglement critiques et livrer une feuille de route priorisée.',
    livrables: ['Entretiens flash dirigeants', 'Cartographie des risques majeurs', 'Plan d’action immédiat à 30 jours'],
  },
  {
    id: 'pack-rh',
    titre: 'Pack RH',
    badge: 'Capital Humain',
    description:
      'Mise en conformité et structuration complète de votre fonction Ressources Humaines : organigramme, référentiel des emplois, grille d’évaluation et procédures.',
    livrables: ['Organigramme & Fiches de poste', 'Système d’évaluation annuel', 'Procédures d’intégration & suivi'],
  },
  {
    id: 'etude-cas',
    titre: 'Étude de cas',
    badge: 'Décision & Projet',
    description:
      'Analyse approfondie de faisabilité économique, financière ou technique pour sécuriser vos investissements, extensions ou lancements d’activités en Côte d’Ivoire.',
    livrables: ['Analyse marché & environnement', 'Modélisation financière complète', 'Scénarios de rentabilité & risques'],
  },
  {
    id: 'audit-flash',
    titre: 'Audit Flash',
    badge: 'Contrôle & Sécurité',
    description:
      'Revue ciblée de vos procédures comptables, financières, administratives ou opérationnelles afin de détecter les anomalies et sécuriser vos opérations.',
    livrables: ['Vérification des contrôles internes', 'Rapport de constats hiérarchisés', 'Recommandations correctives'],
  },
];

const FONDATEURS = [
  {
    id: 'fond-1',
    nom: 'KOUASSI FREJUS',
    titreOfficiel: 'Conseiller Psychologue',
    role: 'Associé Fondateur',
    domaine: 'Conseil en Management',
    initiales: 'KF',
    skinTone: '#8D5524',
    suitColor: '#1E3A8A',
    accentColor: '#FFFFFF',
    glasses: false,
    headwrap: false,
    beard: true,
  },
  {
    id: 'fond-2',
    nom: 'Mme SOUMAHORO KOROTOUMOU',
    titreOfficiel: 'Éducateur Spécialisé',
    role: 'Associée Fondatrice',
    domaine: 'Ingénierie de Formation',
    initiales: 'SK',
    skinTone: '#A5693D',
    suitColor: '#047857',
    accentColor: '#FDE68A',
    glasses: true,
    headwrap: true,
    beard: false,
  },
  {
    id: 'fond-3',
    nom: 'KONAN MATHURIN',
    titreOfficiel: 'Docteur en Sciences Agronomiques et Génie Rural',
    role: 'Associé Fondateur',
    domaine: 'Agro-Pastorale',
    initiales: 'KM',
    skinTone: '#6F4222',
    suitColor: '#D6D3D1',
    accentColor: '#44403C',
    glasses: true,
    headwrap: false,
    beard: false,
  },
  {
    id: 'fond-4',
    nom: 'KOUAKOU MATHIAS',
    titreOfficiel: 'Expert Comptable',
    role: 'Associé Fondateur',
    domaine: 'Finance-Comptabilité',
    initiales: 'KM',
    skinTone: '#86532D',
    suitColor: '#0F172A',
    accentColor: '#991B1B',
    glasses: true,
    headwrap: false,
    beard: false,
  },
];

const ARBORESCENCE_EPF = [
  {
    id: 'br-1',
    code: '1.',
    titre: 'PORTAIL PUBLIC (Vitrine & Acquisition — 0 prix affiché)',
    badge: 'Règle 1 : Zéro tarif public',
    enfants: [
      { id: '1.1', code: '1.1', label: 'Accueil & Hero Institutionnel (« Conseiller, Former, Accompagner, Bâtir ensemble »)', action: { view: 'public', section: 'hero' } },
      { id: '1.2', code: '1.2', label: 'Nos 4 Domaines d’Expertise (Management, Finance, Formation, Agro-Pastorale)', action: { view: 'public', section: 'domaines' } },
      { id: '1.3', code: '1.3', label: 'Nos 4 Offres Phares sur devis (Diagnostic 48h, Pack RH, Étude de cas, Audit Flash)', action: { view: 'public', section: 'offres' } },
      { id: '1.4', code: '1.4', label: 'Nos 4 Membres Fondateurs (Portraits officiels & Gouvernance)', action: { view: 'public', section: 'fondateurs' } },
      { id: '1.5', code: '1.5', label: 'Contacts Directs Côte d’Ivoire (+225 07 07 97 10 22 / +225 07 57 79 14 14)', action: { view: 'public', section: 'contacts' } },
    ],
  },
  {
    id: 'br-2',
    code: '2.',
    titre: 'TUNNEL DE DEMANDE DE DEVIS EN 3 ÉTAPES',
    badge: 'Réf. EPF-2026-XXXX • Réponse 24h',
    enfants: [
      { id: '2.1', code: '2.1', label: 'Étape 1 : Identification (Domaine, Entreprise, Secteur, Localisation, Demandeur)', action: { view: 'devis_form' } },
      { id: '2.2', code: '2.2', label: 'Étape 2 : Qualification & Contacts (Offre demandée, Téléphone, WhatsApp, Email)', action: { view: 'devis_form' } },
      { id: '2.3', code: '2.3', label: 'Étape 3 : Cahier des charges (Besoin, Résultat, Délai, Upload PDF/Image, RGPD)', action: { view: 'devis_form' } },
    ],
  },
  {
    id: 'br-3',
    code: '3.',
    titre: 'ESPACE CLIENT SÉCURISÉ (Cloisonnement RLS)',
    badge: 'Règle 4 : 1 Client = Ses Dossiers',
    enfants: [
      { id: '3.1', code: '3.1', label: 'Suivi Dossier EPF-2026-001 (Jauge circulaire 65% & Chronologie 4 Jalons)', action: { view: 'client', role: { role: 'client', clientId: 'cli-001', nom: 'M. Yao Kouadio Désiré (CLI-CI-001)' } } },
      { id: '3.2', code: '3.2', label: 'Livrables & Documents PDF Téléchargeables', action: { view: 'client', role: { role: 'client', clientId: 'cli-001', nom: 'M. Yao Kouadio Désiré (CLI-CI-001)' } } },
      { id: '3.3', code: '3.3', label: 'Situation Financière (Total / Payé / Reste) & Paiement Wave / Orange / MTN MoMo', action: { view: 'client', role: { role: 'client', clientId: 'cli-001', nom: 'M. Yao Kouadio Désiré (CLI-CI-001)' } } },
      { id: '3.4', code: '3.4', label: 'Messagerie Dédiée par Dossier', action: { view: 'client', role: { role: 'client', clientId: 'cli-001', nom: 'M. Yao Kouadio Désiré (CLI-CI-001)' } } },
    ],
  },
  {
    id: 'br-4',
    code: '4.',
    titre: 'BACK-OFFICE FONDATEURS & EXPERTS (Navigation Arborescente)',
    badge: 'Règles 2, 3 & 4 Actives',
    enfants: [
      { id: '4.1', code: '4.1', label: 'Pilotage : Tableau de bord KPI & Jauge Offre Lancement (X/3 bloquée à 3)', action: { view: 'dashboard', menu: 'Tableau de bord' } },
      { id: '4.2', code: '4.2', label: 'Avant-Vente : Demandes entrantes & Circuit Devis + Verrou Dossier (Règle 2)', action: { view: 'dashboard', menu: 'Devis' } },
      { id: '4.3', code: '4.3', label: 'Production : Dossiers Missions & Ingénierie de Formation', action: { view: 'dashboard', menu: 'Dossiers' } },
      { id: '4.4', code: '4.4', label: 'Finance : Facturation, Acomptes & Encaissements Mobile Money', action: { view: 'dashboard', menu: 'Facturation' } },
      { id: '4.5', code: '4.5', label: 'Administration : Clients, Utilisateurs & Schéma SQL Supabase (10 Tables)', action: { view: 'dashboard', menu: 'Utilisateurs' } },
    ],
  },
];

const STATUTS_DEVIS = [
  'Brouillon',
  'À valider',
  'Envoyé',
  'Accepté',
  'Refusé',
  'Expiré',
];

const SUPABASE_SQL_SCHEMA = `-- ============================================================================
-- SCHEMA SQL SUPABASE COMPLET — EPF SUITE (EXPERTISE PRO FORMA - CÔTE D'IVOIRE)
-- 10 Tables + Contraintes Règles Métier (1, 2, 3, 4) + Row Level Security (RLS)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TABLE CLIENTS
CREATE TABLE public.clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  code_client VARCHAR(30) UNIQUE NOT NULL,
  entreprise VARCHAR(150) NOT NULL,
  secteur VARCHAR(100),
  localisation VARCHAR(120) NOT NULL,
  contact_nom VARCHAR(120) NOT NULL,
  contact_fonction VARCHAR(100),
  telephone VARCHAR(40) NOT NULL,
  whatsapp VARCHAR(40),
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TABLE DEMANDES (Tunnel public 3 étapes)
CREATE TABLE public.demandes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference VARCHAR(30) UNIQUE NOT NULL,
  client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
  domaine VARCHAR(80) NOT NULL CHECK (domaine IN ('Conseil en Management', 'Finance-Comptabilité', 'Ingénierie de Formation', 'Agro-Pastorale')),
  entreprise VARCHAR(150) NOT NULL,
  secteur VARCHAR(100),
  localisation VARCHAR(120) NOT NULL,
  demandeur_nom VARCHAR(120) NOT NULL,
  offre_demandee VARCHAR(100) NOT NULL,
  telephone VARCHAR(40) NOT NULL,
  whatsapp VARCHAR(40),
  email VARCHAR(150) NOT NULL,
  description_besoin TEXT NOT NULL,
  resultat_attendu TEXT NOT NULL,
  delai_souhaite VARCHAR(80),
  piece_jointe_nom VARCHAR(255),
  consentement_rgpd BOOLEAN NOT NULL DEFAULT TRUE CHECK (consentement_rgpd = TRUE),
  statut VARCHAR(40) NOT NULL DEFAULT 'En attente',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TABLE PROMO_LANCEMENT (RÈGLE 3 : Bloquée strictement à 3 bénéficiaires max)
CREATE TABLE public.promo_lancement (
  id SERIAL PRIMARY KEY,
  slot_numero INTEGER UNIQUE NOT NULL CHECK (slot_numero BETWEEN 1 AND 3),
  client_id UUID UNIQUE REFERENCES public.clients(id) ON DELETE RESTRICT,
  devis_id UUID UNIQUE,
  taux_remise NUMERIC(5,2) NOT NULL CHECK (taux_remise BETWEEN 20 AND 30),
  attribue_le TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TABLE DEVIS
CREATE TABLE public.devis (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_devis VARCHAR(30) UNIQUE NOT NULL,
  demande_id UUID REFERENCES public.demandes(id) ON DELETE SET NULL,
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE RESTRICT,
  domaine VARCHAR(80) NOT NULL,
  objet VARCHAR(200) NOT NULL,
  lignes JSONB NOT NULL DEFAULT '[]'::jsonb,
  frais_annexes NUMERIC(12,2) NOT NULL DEFAULT 0,
  remise_lancement_pct NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (remise_lancement_pct = 0 OR (remise_lancement_pct BETWEEN 20 AND 30)),
  total_ht NUMERIC(12,2) NOT NULL,
  total_ttc NUMERIC(12,2) NOT NULL,
  acompte_requis NUMERIC(12,2) NOT NULL DEFAULT 0,
  statut VARCHAR(30) NOT NULL DEFAULT 'Brouillon'
    CHECK (statut IN ('Brouillon', 'À valider', 'Envoyé', 'Accepté', 'Refusé', 'Expiré')),
  acompte_confirme BOOLEAN NOT NULL DEFAULT FALSE,
  date_acompte_confirme TIMESTAMPTZ,
  validite_jours INTEGER DEFAULT 30,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TABLE DOSSIERS (RÈGLE 2 : Création impossible sans Devis Accepté + Acompte confirmé)
CREATE TABLE public.dossiers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference VARCHAR(30) UNIQUE NOT NULL,
  devis_id UUID UNIQUE NOT NULL REFERENCES public.devis(id) ON DELETE RESTRICT,
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE RESTRICT,
  domaine VARCHAR(80) NOT NULL,
  titre VARCHAR(200) NOT NULL,
  expert_referent VARCHAR(120) NOT NULL,
  avancement_pct INTEGER NOT NULL DEFAULT 0 CHECK (avancement_pct BETWEEN 0 AND 100),
  statut VARCHAR(40) NOT NULL DEFAULT 'En cours',
  date_debut DATE DEFAULT CURRENT_DATE,
  date_fin_prevue DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION check_creation_dossier()
RETURNS TRIGGER AS $$
DECLARE
  v_statut VARCHAR(30);
  v_acompte BOOLEAN;
BEGIN
  SELECT statut, acompte_confirme INTO v_statut, v_acompte
  FROM public.devis WHERE id = NEW.devis_id;

  IF v_statut IS DISTINCT FROM 'Accepté' OR v_acompte IS NOT TRUE THEN
    RAISE EXCEPTION 'RÈGLE MÉTIER 2 : Un dossier ne peut être créé que si le devis est Accepté et l''acompte confirmé.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_creation_dossier
BEFORE INSERT ON public.dossiers
FOR EACH ROW EXECUTE FUNCTION check_creation_dossier();

-- 6. TABLE JALONS
CREATE TABLE public.jalons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dossier_id UUID NOT NULL REFERENCES public.dossiers(id) ON DELETE CASCADE,
  ordre INTEGER NOT NULL CHECK (ordre BETWEEN 1 AND 4),
  titre VARCHAR(150) NOT NULL,
  description TEXT,
  statut VARCHAR(30) NOT NULL DEFAULT 'À venir' CHECK (statut IN ('Terminé', 'En cours', 'À venir')),
  date_cible DATE,
  UNIQUE(dossier_id, ordre)
);

-- 7. TABLE FACTURES
CREATE TABLE public.factures (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_facture VARCHAR(30) UNIQUE NOT NULL,
  dossier_id UUID NOT NULL REFERENCES public.dossiers(id) ON DELETE RESTRICT,
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE RESTRICT,
  montant_total NUMERIC(12,2) NOT NULL,
  montant_paye NUMERIC(12,2) NOT NULL DEFAULT 0,
  reste_a_payer NUMERIC(12,2) GENERATED ALWAYS AS (montant_total - montant_paye) STORED,
  statut VARCHAR(30) NOT NULL DEFAULT 'Partiellement payée',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. TABLE PAIEMENTS
CREATE TABLE public.paiements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_tx VARCHAR(50) UNIQUE NOT NULL,
  facture_id UUID NOT NULL REFERENCES public.factures(id) ON DELETE RESTRICT,
  dossier_id UUID NOT NULL REFERENCES public.dossiers(id) ON DELETE RESTRICT,
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE RESTRICT,
  montant NUMERIC(12,2) NOT NULL CHECK (montant > 0),
  operateur VARCHAR(40) NOT NULL CHECK (operateur IN ('Wave', 'Orange Money', 'MTN MoMo', 'Virement / Chèque')),
  numero_payeur VARCHAR(40),
  statut VARCHAR(30) NOT NULL DEFAULT 'Confirmé',
  paid_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. TABLE MESSAGES
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dossier_id UUID NOT NULL REFERENCES public.dossiers(id) ON DELETE CASCADE,
  expediteur_nom VARCHAR(120) NOT NULL,
  expediteur_role VARCHAR(30) NOT NULL CHECK (expediteur_role IN ('Fondateur', 'Expert', 'Client')),
  contenu TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. TABLE DOCUMENTS
CREATE TABLE public.documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dossier_id UUID NOT NULL REFERENCES public.dossiers(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
  titre VARCHAR(180) NOT NULL,
  categorie VARCHAR(60) NOT NULL,
  taille_ko INTEGER DEFAULT 240,
  storage_path TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- POLITIQUES ROW LEVEL SECURITY (RÈGLE 4 : Cloisonnement strict)
ALTER TABLE public.dossiers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "client_voit_ses_dossiers" ON public.dossiers
FOR SELECT USING (
  client_id IN (SELECT id FROM public.clients WHERE user_id = auth.uid())
);

CREATE POLICY "expert_voit_son_domaine" ON public.dossiers
FOR SELECT USING (
  (auth.jwt() -> 'user_metadata' ->> 'role') = 'expert'
  AND domaine = (auth.jwt() -> 'user_metadata' ->> 'domaine')
);

CREATE POLICY "fondateur_voit_tout" ON public.dossiers
FOR ALL USING (
  (auth.jwt() -> 'user_metadata' ->> 'role') = 'fondateur'
);`;

const INITIAL_DATA = {
  clients: [
    {
      id: 'cli-001',
      code_client: 'CLI-CI-001',
      entreprise: 'COOPÉRATIVE AGRO-VIVRIÈRE DU BELIER (CAVB)',
      secteur: 'Agro-industrie & Transformation de manioc',
      localisation: 'Yamoussoukro, Quartier Habitat',
      contact_nom: 'M. Yao Kouadio Désiré',
      contact_fonction: 'Président du Conseil d’Administration',
      telephone: '+225 07 08 45 12 30',
      whatsapp: '+225 07 08 45 12 30',
      email: 'direction@cavb-ci.org',
      created_at: '2026-01-12',
    },
    {
      id: 'cli-002',
      code_client: 'CLI-CI-002',
      entreprise: 'IVOIRE LOGISTIQUE & TRANSIT SA',
      secteur: 'Transport, Logistique & Transit Portuaire',
      localisation: 'Abidjan, Zone Industrielle de Vridi',
      contact_nom: 'Mme Traoré Aïssatou',
      contact_fonction: 'Directrice Administrative et Financière',
      telephone: '+225 05 44 89 10 22',
      whatsapp: '+225 05 44 89 10 22',
      email: 'a.traore@ivoirelogistiquesa.ci',
      created_at: '2026-02-03',
    },
    {
      id: 'cli-003',
      code_client: 'CLI-CI-003',
      entreprise: 'GROUPE SCOLAIRE LES ÉLITES DE BOUAKÉ',
      secteur: 'Enseignement Privé & Formation',
      localisation: 'Bouaké, Quartier Commerce',
      contact_nom: 'M. Bamba Mamadou',
      contact_fonction: 'Fondateur & Directeur Général',
      telephone: '+225 01 40 22 98 11',
      whatsapp: '+225 01 40 22 98 11',
      email: 'contact@elites-bouake.ci',
      created_at: '2026-02-19',
    },
  ],
  promo_lancement: [
    {
      slot_numero: 1,
      client_id: 'cli-001',
      entreprise: 'COOPÉRATIVE AGRO-VIVRIÈRE DU BELIER (CAVB)',
      devis_numero: 'DEV-2026-001',
      taux_remise: 25,
      attribue_le: '2026-01-15',
    },
    {
      slot_numero: 2,
      client_id: 'cli-002',
      entreprise: 'IVOIRE LOGISTIQUE & TRANSIT SA',
      devis_numero: 'DEV-2026-002',
      taux_remise: 20,
      attribue_le: '2026-02-06',
    },
  ],
  demandes: [
    {
      id: 'dem-001',
      reference: 'EPF-2026-0084',
      client_id: 'cli-003',
      domaine: 'Ingénierie de Formation',
      entreprise: 'GROUPE SCOLAIRE LES ÉLITES DE BOUAKÉ',
      secteur: 'Enseignement Privé & Formation',
      localisation: 'Bouaké',
      demandeur_nom: 'M. Bamba Mamadou (DG)',
      offre_demandee: 'Pack RH',
      telephone: '+225 01 40 22 98 11',
      whatsapp: '+225 01 40 22 98 11',
      email: 'contact@elites-bouake.ci',
      description_besoin:
        'Structuration de notre service RH pour 65 enseignants et personnels administratifs : fiches de poste, grille d’évaluation et plan de formation pédagogique.',
      resultat_attendu:
        'Disposer d’un manuel de procédures RH opérationnel et d’un plan de renforcement des capacités avant la rentrée.',
      delai_souhaite: '4 semaines',
      piece_jointe_nom: 'Organigramme_Actuel_Elites.pdf',
      consentement_rgpd: true,
      statut: 'En attente',
      created_at: '2026-12-06',
    },
    {
      id: 'dem-002',
      reference: 'EPF-2026-0091',
      client_id: null,
      domaine: 'Agro-Pastorale',
      entreprise: 'FERME AVICOLE & PISCICOLE DE KORHOGO',
      secteur: 'Élevage avicole et pisciculture moderne',
      localisation: 'Korhogo',
      demandeur_nom: 'M. Coulibaly Seydou (Gérant)',
      offre_demandee: 'Étude de cas',
      telephone: '+225 07 68 33 19 04',
      whatsapp: '+225 07 68 33 19 04',
      email: 's.coulibaly@fermekorhogo.ci',
      description_besoin:
        'Étude de faisabilité technique et financière pour l’extension d’une unité de production de 25 000 poulets de chair et une provenderie intégrée.',
      resultat_attendu:
        'Dossier bancable complet conforme aux exigences des institutions financières ivoiriennes.',
      delai_souhaite: '3 semaines',
      piece_jointe_nom: 'Plan_Foncier_Site_Korhogo.pdf',
      consentement_rgpd: true,
      statut: 'En attente',
      created_at: '2026-12-07',
    },
  ],
  devis: [
    {
      id: 'dev-001',
      numero_devis: 'DEV-2026-001',
      demande_id: 'dem-hist-001',
      client_id: 'cli-001',
      entreprise: 'COOPÉRATIVE AGRO-VIVRIÈRE DU BELIER (CAVB)',
      domaine: 'Agro-Pastorale',
      objet: 'Étude de faisabilité & Structuration unité semi-industrielle d’attiéké',
      lignes: [
        { id: 'l1', designation: 'Diagnostic terrain & audit de la chaîne d’approvisionnement manioc', qte: 1, pu: 1200000 },
        { id: 'l2', designation: 'Étude technique, dimensionnement équipements & business plan 5 ans', qte: 1, pu: 2200000 },
        { id: 'l3', designation: 'Formation des responsables de coopérative à la gestion analytique', qte: 2, pu: 400000 },
      ],
      frais_annexes: 200000,
      remise_lancement_pct: 25,
      total_ht: 3350000,
      total_ttc: 3350000,
      acompte_requis: 1675000,
      statut: 'Accepté',
      acompte_confirme: true,
      date_acompte_confirme: '2026-01-18',
      created_at: '2026-01-15',
    },
    {
      id: 'dev-002',
      numero_devis: 'DEV-2026-002',
      demande_id: 'dem-hist-002',
      client_id: 'cli-002',
      entreprise: 'IVOIRE LOGISTIQUE & TRANSIT SA',
      domaine: 'Finance-Comptabilité',
      objet: 'Audit Flash SYSCOHADA & Mise en place du contrôle de gestion analytique',
      lignes: [
        { id: 'l1', designation: 'Revue des procédures comptables et contrôle interne', qte: 1, pu: 1500000 },
        { id: 'l2', designation: 'Conception des tableaux de bord de rentabilité par dossier transit', qte: 1, pu: 1250000 },
      ],
      frais_annexes: 125000,
      remise_lancement_pct: 20,
      total_ht: 2300000,
      total_ttc: 2300000,
      acompte_requis: 1150000,
      statut: 'Accepté',
      acompte_confirme: true,
      date_acompte_confirme: '2026-02-09',
      created_at: '2026-02-06',
    },
    {
      id: 'dev-003',
      numero_devis: 'DEV-2026-003',
      demande_id: 'dem-001',
      client_id: 'cli-003',
      entreprise: 'GROUPE SCOLAIRE LES ÉLITES DE BOUAKÉ',
      domaine: 'Ingénierie de Formation',
      objet: 'Pack RH complet & Ingénierie du plan de formation annuel',
      lignes: [
        { id: 'l1', designation: 'Cartographie des emplois & 18 fiches de poste normalisées', qte: 1, pu: 950000 },
        { id: 'l2', designation: 'Grille d’évaluation annuelle & manuel de procédures RH', qte: 1, pu: 750000 },
      ],
      frais_annexes: 100000,
      remise_lancement_pct: 0,
      total_ht: 1800000,
      total_ttc: 1800000,
      acompte_requis: 900000,
      statut: 'Accepté',
      acompte_confirme: false,
      date_acompte_confirme: null,
      created_at: '2026-12-05',
    },
  ],
  dossiers: [
    {
      id: 'dos-001',
      reference: 'EPF-2026-001',
      devis_id: 'dev-001',
      client_id: 'cli-001',
      entreprise: 'COOPÉRATIVE AGRO-VIVRIÈRE DU BELIER (CAVB)',
      domaine: 'Agro-Pastorale',
      titre: 'Étude de faisabilité & Structuration unité semi-industrielle d’attiéké',
      expert_referent: 'KONAN MATHURIN',
      avancement_pct: 65,
      statut: 'En cours',
      date_debut: '2026-01-20',
      date_fin_prevue: '2026-12-22',
      jalons: [
        { id: 'j1', ordre: 1, titre: 'Cadrage & Collecte documentaire', description: 'Validation du cahier des charges, collecte des données de production des 12 groupements membres à Yamoussoukro.', statut: 'Terminé', date_cible: '2026-02-05' },
        { id: 'j2', ordre: 2, titre: 'Diagnostic terrain & Audit des capacités', description: 'Visite des parcelles de manioc, évaluation des rendements et analyse des flux logistiques actuels.', statut: 'Terminé', date_cible: '2026-03-15' },
        { id: 'j3', ordre: 3, titre: 'Élaboration du Business Plan & Modélisation financière', description: 'Rédaction du dossier bancable sur 5 ans, dimensionnement des équipements et formation des gestionnaires.', statut: 'En cours', date_cible: '2026-12-12' },
        { id: 'j4', ordre: 4, titre: 'Restitution finale & Remise des livrables certifiés', description: 'Présentation officielle devant le Conseil d’Administration et remise du rapport définitif.', statut: 'À venir', date_cible: '2026-12-22' },
      ],
    },
    {
      id: 'dos-002',
      reference: 'EPF-2026-002',
      devis_id: 'dev-002',
      client_id: 'cli-002',
      entreprise: 'IVOIRE LOGISTIQUE & TRANSIT SA',
      domaine: 'Finance-Comptabilité',
      titre: 'Audit Flash SYSCOHADA & Contrôle de gestion analytique',
      expert_referent: 'KOUAKOU MATHIAS',
      avancement_pct: 85,
      statut: 'En cours',
      date_debut: '2026-02-12',
      date_fin_prevue: '2026-12-18',
      jalons: [
        { id: 'j2-1', ordre: 1, titre: 'Revue des cycles comptables & fiscaux', description: 'Analyse des balances et conformité SYSCOHADA révisé.', statut: 'Terminé', date_cible: '2026-03-01' },
        { id: 'j2-2', ordre: 2, titre: 'Cartographie des marges par dossier transit', description: 'Identification des coûts cachés sur les opérations portuaires.', statut: 'Terminé', date_cible: '2026-04-10' },
        { id: 'j2-3', ordre: 3, titre: 'Déploiement des tableaux de bord direction', description: 'Paramétrage des indicateurs hebdomadaires de trésorerie.', statut: 'Terminé', date_cible: '2026-11-28' },
        { id: 'j2-4', ordre: 4, titre: 'Clôture & Manuel de procédures financières', description: 'Validation finale avec la Direction Générale.', statut: 'En cours', date_cible: '2026-12-18' },
      ],
    },
  ],
  factures: [
    {
      id: 'fac-001',
      numero_facture: 'FAC-2026-001',
      dossier_id: 'dos-001',
      dossier_ref: 'EPF-2026-001',
      client_id: 'cli-001',
      entreprise: 'COOPÉRATIVE AGRO-VIVRIÈRE DU BELIER (CAVB)',
      montant_total: 3350000,
      montant_paye: 2177500,
      statut: 'Partiellement payée',
      created_at: '2026-01-18',
    },
    {
      id: 'fac-002',
      numero_facture: 'FAC-2026-002',
      dossier_id: 'dos-002',
      dossier_ref: 'EPF-2026-002',
      client_id: 'cli-002',
      entreprise: 'IVOIRE LOGISTIQUE & TRANSIT SA',
      montant_total: 2300000,
      montant_paye: 1840000,
      statut: 'Partiellement payée',
      created_at: '2026-02-09',
    },
  ],
  paiements: [
    {
      id: 'pay-001',
      reference_tx: 'WV-CI-8849201',
      facture_id: 'fac-001',
      dossier_id: 'dos-001',
      client_id: 'cli-001',
      montant: 1675000,
      operateur: 'Wave',
      numero_payeur: '+225 07 08 45 12 30',
      statut: 'Confirmé',
      paid_at: '2026-01-18 14:22',
    },
    {
      id: 'pay-002',
      reference_tx: 'OM-CI-4410982',
      facture_id: 'fac-001',
      dossier_id: 'dos-001',
      client_id: 'cli-001',
      montant: 502500,
      operateur: 'Orange Money',
      numero_payeur: '+225 07 08 45 12 30',
      statut: 'Confirmé',
      paid_at: '2026-06-14 10:05',
    },
    {
      id: 'pay-003',
      reference_tx: 'MTN-CI-7721904',
      facture_id: 'fac-002',
      dossier_id: 'dos-002',
      client_id: 'cli-002',
      montant: 1840000,
      operateur: 'MTN MoMo',
      numero_payeur: '+225 05 44 89 10 22',
      statut: 'Confirmé',
      paid_at: '2026-02-09 16:40',
    },
  ],
  messages: [
    {
      id: 'msg-001',
      dossier_id: 'dos-001',
      expediteur_nom: 'KONAN MATHURIN',
      expediteur_role: 'Expert',
      contenu: 'Le rapport de diagnostic terrain sur les parcelles de manioc à Yamoussoukro est déposé. Le modèle financier 5 ans est en cours de finalisation.',
      date: '2026-12-05 09:30',
    },
    {
      id: 'msg-002',
      dossier_id: 'dos-001',
      expediteur_nom: 'M. Yao Kouadio Désiré',
      expediteur_role: 'Client',
      contenu: 'Bien reçu. Nos responsables de groupements sont disponibles jeudi pour valider les hypothèses de production.',
      date: '2026-12-05 11:15',
    },
    {
      id: 'msg-003',
      dossier_id: 'dos-002',
      expediteur_nom: 'KOUAKOU MATHIAS',
      expediteur_role: 'Expert',
      contenu: 'Les tableaux de bord de rentabilité par dossier transit sont opérationnels. Nous finalisons le manuel de procédures.',
      date: '2026-12-06 15:40',
    },
  ],
  documents: [
    {
      id: 'doc-001',
      dossier_id: 'dos-001',
      client_id: 'cli-001',
      titre: 'Note_Cadrage_CAVB_Yamoussoukro.pdf',
      categorie: 'Diagnostic',
      taille: '420 Ko',
      date: '2026-02-05',
    },
    {
      id: 'doc-002',
      dossier_id: 'dos-001',
      client_id: 'cli-001',
      titre: 'Rapport_Diagnostic_Terrain_Manioc.pdf',
      categorie: 'Livrable Jalon 2',
      taille: '1.4 Mo',
      date: '2026-03-16',
    },
    {
      id: 'doc-003',
      dossier_id: 'dos-002',
      client_id: 'cli-002',
      titre: 'Audit_SYSCOHADA_Synthese_Vridi.pdf',
      categorie: 'Audit',
      taille: '890 Ko',
      date: '2026-04-12',
    },
  ],
};

// ----------------------------------------------------------------------------
// 2. UTILITAIRES & GÉNÉRATEUR PDF NATIF (SANS DÉPENDANCE EXTERNE)
// ----------------------------------------------------------------------------

const formatFCFA = (val) => `${Number(val || 0).toLocaleString('fr-FR')} FCFA`;

const sanitizePdfText = (str = '') =>
  String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

function downloadSimplePdf(filename, lines = []) {
  try {
    const pageHeight = 842;
    let y = 745;
    const contentOps = [
      'BT',
      '/F1 16 Tf',
      '50 800 Td',
      '(EXPERTISE PRO FORMA - EPF SUITE) Tj',
      '/F1 10 Tf',
      '0 -18 Td',
      '(Conseiller, Former, Accompagner, Batir ensemble - Cote d Ivoire) Tj',
      'ET',
      '50 765 m 545 765 l S',
    ];

    lines.forEach((line) => {
      if (y < 60) return;
      contentOps.push('BT', '/F1 10 Tf', `50 ${y} Td`, `(${sanitizePdfText(line)}) Tj`, 'ET');
      y -= 16;
    });

    const streamContent = contentOps.join('\n');
    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 ${pageHeight}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj`,
      `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += `${obj}\n`;
    });

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (err) {
    console.error('Erreur génération PDF :', err);
  }
}

// ----------------------------------------------------------------------------
// 3. COMPOSANTS VISUELS MÉTIERS
// ----------------------------------------------------------------------------

function PortraitFondateur({ fondateur }) {
  return (
    <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#C9A227] shadow-md flex items-center justify-center bg-[#0A1F44] shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-label={fondateur.nom}>
        <rect width="100" height="100" fill="#0A1F44" />
        <circle cx="50" cy="48" r="38" fill={fondateur.suitColor} opacity="0.25" />
        <path d="M18 96 C20 72, 34 65, 50 65 C66 65, 80 72, 82 96 Z" fill={fondateur.suitColor} />
        <polygon points="42,66 58,66 50,86" fill={fondateur.accentColor} />
        <rect x="44" y="54" width="12" height="14" rx="4" fill={fondateur.skinTone} />
        <ellipse cx="50" cy="42" rx="16" ry="20" fill={fondateur.skinTone} />
        {fondateur.headwrap ? (
          <path d="M32 36 C33 16, 67 16, 68 36 C60 28, 40 28, 32 36 Z" fill="#C9A227" />
        ) : (
          <path d="M34 35 C35 19, 65 19, 66 35 C60 26, 40 26, 34 35 Z" fill="#1E293B" />
        )}
        <circle cx="44" cy="41" r="1.8" fill="#0F172A" />
        <circle cx="56" cy="41" r="1.8" fill="#0F172A" />
        {fondateur.glasses && (
          <g stroke="#C9A227" strokeWidth="1.5" fill="none">
            <rect x="38" y="37" width="10" height="8" rx="2" />
            <rect x="52" y="37" width="10" height="8" rx="2" />
            <line x1="48" y1="41" x2="52" y2="41" />
          </g>
        )}
        <path d="M45 50 Q50 54 55 50" stroke="#451A03" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {fondateur.beard && (
          <path d="M35 45 C36 59, 64 59, 65 45 C61 55, 39 55, 35 45 Z" fill="#1E293B" opacity="0.85" />
        )}
      </svg>
    </div>
  );
}

function JaugeAvancement({ pct = 0 }) {
  const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} stroke="#E2E8F0" strokeWidth="7" fill="none" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="#C9A227"
          strokeWidth="7"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-base font-extrabold text-[#0A1F44]">{clamped}%</span>
    </div>
  );
}

function ArborescenceInteractive({ onNavigateAction, currentRole }) {
  const [expandedIds, setExpandedIds] = useState(['br-1', 'br-2', 'br-3', 'br-4']);

  const toggleBranch = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#0A1F44] text-[#C9A227]">
            <FolderTree className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#0A1F44] text-sm md:text-base">
              Arborescence Hiérarchique Complète — EPF SUITE
            </h3>
            <p className="text-xs text-slate-500">
              Cliquez sur un nœud pour accéder directement à la vue ou au module correspondant
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-[#0A1F44] border border-[#C9A227]/40">
          Profil actif : {currentRole.nom}
        </span>
      </div>

      <div className="space-y-3">
        {ARBORESCENCE_EPF.map((branche) => {
          const isOpen = expandedIds.includes(branche.id);
          return (
            <div key={branche.id} className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleBranch(branche.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#F8FAFC] hover:bg-slate-100 text-left transition"
              >
                <div className="flex items-center gap-2.5">
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-[#0A1F44] shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#0A1F44] shrink-0" />
                  )}
                  <span className="font-extrabold text-[#C9A227] text-sm">{branche.code}</span>
                  <span className="font-bold text-[#0A1F44] text-xs md:text-sm">{branche.titre}</span>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#0A1F44] text-white shrink-0">
                  {branche.badge}
                </span>
              </button>

              {isOpen && (
                <div className="divide-y divide-slate-100 bg-white">
                  {branche.enfants.map((noeud) => (
                    <button
                      key={noeud.id}
                      type="button"
                      onClick={() => onNavigateAction(noeud.action)}
                      className="w-full flex items-center justify-between gap-3 px-6 py-2.5 text-left text-xs md:text-sm text-slate-700 hover:bg-amber-50/60 hover:text-[#0A1F44] transition group"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#C9A227]">{noeud.code}</span>
                        <span>{noeud.label}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0A1F44] group-hover:translate-x-0.5 transition shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 4. APPLICATION PRINCIPALE EPF SUITE
// ----------------------------------------------------------------------------

function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [view, setView] = useState('public'); // 'public' | 'devis_form' | 'client' | 'dashboard'
  const [activeMenu, setActiveMenu] = useState('Tableau de bord');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [toast, setToast] = useState(null);

  // Rôle actif (Règle 4 : Cloisonnement RBAC)
  const [currentRole, setCurrentRole] = useState({
    role: 'fondateur',
    domaine: null,
    clientId: null,
    nom: 'KOUASSI FREJUS (Fondateur)',
  });

  // Tunnel de devis en 3 étapes (Règle 1 : Aucun prix public)
  const [devisStep, setDevisStep] = useState(1);
  const [devisForm, setDevisForm] = useState({
    domaine: 'Conseil en Management',
    entreprise: '',
    secteur: '',
    localisation: 'Yamoussoukro',
    demandeur_nom: '',
    offre_demandee: 'Diagnostic Express 48h',
    telephone: '',
    whatsapp: '',
    email: '',
    description_besoin: '',
    resultat_attendu: '',
    delai_souhaite: '3 semaines',
    piece_jointe_nom: '',
    consentement_rgpd: false,
  });
  const [lastCreatedRef, setLastCreatedRef] = useState(null);

  // Création de devis Back-Office
  const [newDevisClientId, setNewDevisClientId] = useState('cli-003');
  const [newDevisObjet, setNewDevisObjet] = useState('Accompagnement stratégique & Structuration');
  const [newDevisMontant, setNewDevisMontant] = useState(1500000);
  const [newDevisPromoPct, setNewDevisPromoPct] = useState(25);

  // Espace client : messagerie & Mobile Money
  const [selectedClientDossierId, setSelectedClientDossierId] = useState('dos-001');
  const [newMessageText, setNewMessageText] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(500000);
  const [paymentOperator, setPaymentOperator] = useState('Wave');
  const [paymentPhone, setPaymentPhone] = useState('+225 07 08 45 12 30');

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4200);
  };

  // Règle 3 : Offre de lancement limitée strictement à 3 clients (bloquée à 3/3)
  const promoSlotsUsed = data.promo_lancement.length;
  const promoBloquee = promoSlotsUsed >= 3;

  // Cloisonnement strict selon currentRole (Règle 4)
  const dossiersVisibles = useMemo(() => {
    if (currentRole.role === 'fondateur') return data.dossiers;
    if (currentRole.role === 'expert') {
      return data.dossiers.filter((d) => d.domaine === currentRole.domaine);
    }
    if (currentRole.role === 'client') {
      return data.dossiers.filter((d) => d.client_id === currentRole.clientId);
    }
    return [];
  }, [data.dossiers, currentRole]);

  const devisVisibles = useMemo(() => {
    if (currentRole.role === 'fondateur') return data.devis;
    if (currentRole.role === 'expert') {
      return data.devis.filter((dv) => dv.domaine === currentRole.domaine);
    }
    if (currentRole.role === 'client') {
      return data.devis.filter((dv) => dv.client_id === currentRole.clientId);
    }
    return [];
  }, [data.devis, currentRole]);

  const facturesVisibles = useMemo(() => {
    if (currentRole.role === 'fondateur') return data.factures;
    if (currentRole.role === 'expert') {
      const ids = new Set(dossiersVisibles.map((d) => d.id));
      return data.factures.filter((f) => ids.has(f.dossier_id));
    }
    if (currentRole.role === 'client') {
      return data.factures.filter((f) => f.client_id === currentRole.clientId);
    }
    return [];
  }, [data.factures, dossiersVisibles, currentRole]);

  // Exports PDF natifs
  const handleDownloadDevisPdf = (dv) => {
    downloadSimplePdf(`${dv.numero_devis}.pdf`, [
      `DOCUMENT : DEVIS OFFICIEL (${dv.numero_devis})`,
      `Date d'emission : ${dv.created_at} | Statut : ${dv.statut}`,
      `Client : ${dv.entreprise}`,
      `Domaine d'expertise : ${dv.domaine}`,
      `Objet de la mission : ${dv.objet}`,
      '--------------------------------------------------------------------',
      ...(dv.lignes || []).map(
        (l) => `- ${l.designation} (Qte: ${l.qte} x ${formatFCFA(l.pu)})`
      ),
      '--------------------------------------------------------------------',
      `Remise offre de lancement : ${dv.remise_lancement_pct || 0}%`,
      `Montant Total : ${formatFCFA(dv.total_ttc)}`,
      `Acompte requis : ${formatFCFA(dv.acompte_requis)} (Confirme : ${dv.acompte_confirme ? 'OUI' : 'NON'})`,
    ]);
    notify(`PDF du devis ${dv.numero_devis} téléchargé.`);
  };

  const handleDownloadFacturePdf = (fac) => {
    const reste = Math.max(0, fac.montant_total - fac.montant_paye);
    downloadSimplePdf(`${fac.numero_facture}.pdf`, [
      `DOCUMENT : FACTURE / RECU DE REGLEMENT (${fac.numero_facture})`,
      `Date : ${fac.created_at} | Dossier : ${fac.dossier_ref} | Statut : ${fac.statut}`,
      `Client : ${fac.entreprise}`,
      '--------------------------------------------------------------------',
      `Montant Total Facture : ${formatFCFA(fac.montant_total)}`,
      `Montant Deja Regle : ${formatFCFA(fac.montant_paye)}`,
      `Reste a Payer : ${formatFCFA(reste)}`,
      '--------------------------------------------------------------------',
      'Modes de paiement : Wave, Orange Money, MTN MoMo, Virement.',
    ]);
    notify(`PDF de la facture ${fac.numero_facture} téléchargé.`);
  };

  const handleDownloadDossierPdf = (dos) => {
    downloadSimplePdf(`${dos.reference}_Suivi_Jalons.pdf`, [
      `FICHE DE SUIVI DE DOSSIER (${dos.reference})`,
      `Client : ${dos.entreprise}`,
      `Domaine : ${dos.domaine} | Expert referent : ${dos.expert_referent}`,
      `Intitule : ${dos.titre}`,
      `Avancement global : ${dos.avancement_pct}% | Statut : ${dos.statut}`,
      '--------------------------------------------------------------------',
      'CHRONOLOGIE DES JALONS :',
      ...(dos.jalons || []).map(
        (j) => `Jalon ${j.ordre} [${j.statut}] - ${j.titre} (Echeance : ${j.date_cible})`
      ),
    ]);
    notify(`PDF de suivi ${dos.reference} téléchargé.`);
  };

  const handleDownloadDeliverablePdf = (doc, dossier) => {
    downloadSimplePdf(doc.titre, [
      `LIVRABLE OFFICIEL : ${doc.titre}`,
      `Categorie : ${doc.categorie} | Date : ${doc.date} | Taille : ${doc.taille}`,
      `Dossier : ${dossier?.reference || ''} - ${dossier?.entreprise || ''}`,
      '--------------------------------------------------------------------',
      'Document certifie par le cabinet EXPERTISE PRO FORMA (Cote d Ivoire).',
    ]);
    notify(`Livrable ${doc.titre} téléchargé.`);
  };

  const handleTreeNavigation = (action) => {
    if (action.role) {
      setCurrentRole({
        role: action.role.role,
        domaine: action.role.domaine || null,
        clientId: action.role.clientId || null,
        nom: action.role.nom,
      });
    }
    if (action.menu) setActiveMenu(action.menu);
    setView(action.view);
    if (action.section) {
      setTimeout(() => {
        const el = document.getElementById(action.section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  const handleSubmitDemande = (e) => {
    e.preventDefault();
    if (!devisForm.consentement_rgpd) {
      notify('Veuillez accepter la politique de confidentialité RGPD.', 'error');
      return;
    }
    const refCode = `EPF-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const nouvelleDemande = {
      id: `dem-${Date.now()}`,
      reference: refCode,
      client_id: null,
      ...devisForm,
      statut: 'En attente',
      created_at: '2026-12-09',
    };

    setData((prev) => ({
      ...prev,
      demandes: [nouvelleDemande, ...prev.demandes],
    }));
    setLastCreatedRef(refCode);
    setDevisStep(4);
    notify(`Demande ${refCode} transmise à nos experts.`);
  };

  const handleCreateDevis = (e) => {
    e.preventDefault();
    const clientObj = data.clients.find((c) => c.id === newDevisClientId) || data.clients[0];
    const applyPromo = !promoBloquee && newDevisPromoPct >= 20 && newDevisPromoPct <= 30;
    const remisePct = applyPromo ? Number(newDevisPromoPct) : 0;
    const brut = Number(newDevisMontant) || 1000000;
    const net = Math.round(brut * (1 - remisePct / 100));
    const acompte = Math.round(net * 0.5);
    const numero = `DEV-2026-${String(data.devis.length + 1).padStart(3, '0')}`;

    const domaineAttribue =
      clientObj.id === 'cli-001'
        ? 'Agro-Pastorale'
        : clientObj.id === 'cli-002'
        ? 'Finance-Comptabilité'
        : 'Ingénierie de Formation';

    const nouveauDevis = {
      id: `dev-${Date.now()}`,
      numero_devis: numero,
      demande_id: null,
      client_id: clientObj.id,
      entreprise: clientObj.entreprise,
      domaine: domaineAttribue,
      objet: newDevisObjet,
      lignes: [{ id: `l-${Date.now()}`, designation: newDevisObjet, qte: 1, pu: brut }],
      frais_annexes: 0,
      remise_lancement_pct: remisePct,
      total_ht: net,
      total_ttc: net,
      acompte_requis: acompte,
      statut: 'Envoyé',
      acompte_confirme: false,
      date_acompte_confirme: null,
      created_at: '2026-12-09',
    };

    const alreadyInPromo = data.promo_lancement.some((p) => p.client_id === clientObj.id);
    const nextPromoList =
      applyPromo && !alreadyInPromo && data.promo_lancement.length < 3
        ? [
            ...data.promo_lancement,
            {
              slot_numero: data.promo_lancement.length + 1,
              client_id: clientObj.id,
              entreprise: clientObj.entreprise,
              devis_numero: numero,
              taux_remise: remisePct,
              attribue_le: '2026-12-09',
            },
          ]
        : data.promo_lancement;

    setData((prev) => ({
      ...prev,
      devis: [nouveauDevis, ...prev.devis],
      promo_lancement: nextPromoList,
    }));
    notify(
      `Devis ${numero} émis${remisePct > 0 ? ` avec remise lancement -${remisePct}% (${nextPromoList.length}/3)` : ''}.`
    );
  };

  const handleUpdateDevisStatus = (devisId, nextStatut) => {
    setData((prev) => ({
      ...prev,
      devis: prev.devis.map((dv) => (dv.id === devisId ? { ...dv, statut: nextStatut } : dv)),
    }));
    notify(`Statut du devis mis à jour : ${nextStatut}`);
  };

  const handleConfirmAcompte = (devisId) => {
    setData((prev) => ({
      ...prev,
      devis: prev.devis.map((dv) =>
        dv.id === devisId ? { ...dv, acompte_confirme: true, date_acompte_confirme: '2026-12-09' } : dv
      ),
    }));
    notify('Acompte confirmé : création du dossier débloquée (Règle 2).');
  };

  const handleCreateDossierFromDevis = (dv) => {
    if (dv.statut !== 'Accepté' || !dv.acompte_confirme) {
      notify(
        'VERROU RÈGLE 2 : Un dossier ne peut être créé que si Devis = "Accepté" ET Acompte confirmé = true.',
        'error'
      );
      return;
    }

    if (data.dossiers.some((d) => d.devis_id === dv.id)) {
      notify('Un dossier existe déjà pour ce devis.', 'error');
      return;
    }

    const newDossierId = `dos-${Date.now()}`;
    const refDossier = `EPF-2026-${String(data.dossiers.length + 1).padStart(3, '0')}`;
    const jalonsTemplates = (
      TEMPLATES_JALONS_PAR_DOMAINE[dv.domaine] || TEMPLATES_JALONS_PAR_DOMAINE['Conseil en Management']
    ).map((j, idx) => ({ id: `j-${Date.now()}-${idx}`, ...j }));

    const nouveauDossier = {
      id: newDossierId,
      reference: refDossier,
      devis_id: dv.id,
      client_id: dv.client_id,
      entreprise: dv.entreprise,
      domaine: dv.domaine,
      titre: dv.objet,
      expert_referent:
        dv.domaine === 'Agro-Pastorale'
          ? 'KONAN MATHURIN'
          : dv.domaine === 'Finance-Comptabilité'
          ? 'KOUAKOU MATHIAS'
          : dv.domaine === 'Ingénierie de Formation'
          ? 'Mme SOUMAHORO KOROTOUMOU'
          : 'KOUASSI FREJUS',
      avancement_pct: 15,
      statut: 'En cours',
      date_debut: '2026-12-09',
      date_fin_prevue: '2027-02-28',
      jalons: jalonsTemplates,
    };

    const nouvelleFacture = {
      id: `fac-${Date.now()}`,
      numero_facture: `FAC-2026-${String(data.factures.length + 1).padStart(3, '0')}`,
      dossier_id: newDossierId,
      dossier_ref: refDossier,
      client_id: dv.client_id,
      entreprise: dv.entreprise,
      montant_total: dv.total_ttc,
      montant_paye: dv.acompte_requis,
      statut: 'Partiellement payée',
      created_at: '2026-12-09',
    };

    setData((prev) => ({
      ...prev,
      dossiers: [nouveauDossier, ...prev.dossiers],
      factures: [nouvelleFacture, ...prev.factures],
    }));

    setActiveMenu('Dossiers');
    notify(`Dossier ${refDossier} créé avec ses 4 jalons métiers (${dv.domaine}).`);
  };

  const handleToggleJalon = (dossierId, jalonId) => {
    setData((prev) => ({
      ...prev,
      dossiers: prev.dossiers.map((dos) => {
        if (dos.id !== dossierId) return dos;
        const updatedJalons = dos.jalons.map((j) => {
          if (j.id !== jalonId) return j;
          const nextStatut =
            j.statut === 'Terminé' ? 'En cours' : j.statut === 'En cours' ? 'Terminé' : 'En cours';
          return { ...j, statut: nextStatut };
        });
        const doneCount = updatedJalons.filter((j) => j.statut === 'Terminé').length;
        const inProgressCount = updatedJalons.filter((j) => j.statut === 'En cours').length;
        const nextPct = Math.min(100, Math.round(((doneCount + inProgressCount * 0.4) / updatedJalons.length) * 100));
        return {
          ...dos,
          jalons: updatedJalons,
          avancement_pct: nextPct,
          statut: nextPct === 100 ? 'Clôturé' : 'En cours',
        };
      }),
    }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;
    const msg = {
      id: `msg-${Date.now()}`,
      dossier_id: selectedClientDossierId,
      expediteur_nom: currentRole.nom,
      expediteur_role:
        currentRole.role === 'client' ? 'Client' : currentRole.role === 'expert' ? 'Expert' : 'Fondateur',
      contenu: newMessageText.trim(),
      date: '2026-12-09 01:28',
    };
    setData((prev) => ({ ...prev, messages: [...prev.messages, msg] }));
    setNewMessageText('');
    notify('Message envoyé dans le fil sécurisé du dossier.');
  };

  const handleMobilePayment = (e) => {
    e.preventDefault();
    const montantNum = Number(paymentAmount);
    if (!montantNum || montantNum <= 0) {
      notify('Saisissez un montant valide en FCFA.', 'error');
      return;
    }
    const targetFacture =
      facturesVisibles.find((f) => f.dossier_id === selectedClientDossierId) || facturesVisibles[0];
    if (!targetFacture) {
      notify('Aucune facture rattachée à ce dossier.', 'error');
      return;
    }

    const txRef = `${paymentOperator.slice(0, 3).toUpperCase()}-CI-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const newTx = {
      id: `pay-${Date.now()}`,
      reference_tx: txRef,
      facture_id: targetFacture.id,
      dossier_id: targetFacture.dossier_id,
      client_id: targetFacture.client_id,
      montant: montantNum,
      operateur: paymentOperator,
      numero_payeur: paymentPhone,
      statut: 'Confirmé',
      paid_at: '2026-12-09 01:28',
    };

    setData((prev) => ({
      ...prev,
      paiements: [newTx, ...prev.paiements],
      factures: prev.factures.map((f) => {
        if (f.id !== targetFacture.id) return f;
        const nextPaye = Math.min(f.montant_total, f.montant_paye + montantNum);
        return {
          ...f,
          montant_paye: nextPaye,
          statut: nextPaye >= f.montant_total ? 'Soldée' : 'Partiellement payée',
        };
      }),
    }));
    notify(`Paiement ${paymentOperator} (${txRef}) confirmé : ${formatFCFA(montantNum)}.`);
  };

  const handleCopySql = () => {
    navigator.clipboard?.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
    notify('Script SQL Supabase (10 tables + RLS) copié.');
  };

  // --------------------------------------------------------------------------
  // RENDU : BARRE DE NAVIGATION GLOBALE
  // --------------------------------------------------------------------------
  const renderNavbar = () => (
    <header className="sticky top-0 z-40 bg-[#0A1F44] text-white border-b border-[#C9A227]/30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setView('public')}
          className="flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-[#C9A227] text-[#0A1F44] font-black flex items-center justify-center text-sm shadow">
            EPF
          </div>
          <div>
            <div className="font-extrabold tracking-wide text-sm md:text-base flex items-center gap-2">
              <span>EPF SUITE</span>
              <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-white/10 text-[#C9A227] font-semibold">
                PWA • CI
              </span>
            </div>
            <div className="text-[11px] text-slate-300 hidden sm:block">
              EXPERTISE PRO FORMA • Ingénierie &amp; Conseil
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-2 text-xs lg:text-sm font-medium">
          <button
            type="button"
            onClick={() => setView('public')}
            className={`px-3.5 py-2 rounded-lg transition ${
              view === 'public' ? 'bg-[#C9A227] text-[#0A1F44] font-bold' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            Portail Public
          </button>
          <button
            type="button"
            onClick={() => {
              setDevisStep(1);
              setView('devis_form');
            }}
            className={`px-3.5 py-2 rounded-lg transition ${
              view === 'devis_form' ? 'bg-[#C9A227] text-[#0A1F44] font-bold' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            Demander un Devis
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentRole({
                role: 'client',
                domaine: null,
                clientId: 'cli-001',
                nom: 'M. Yao Kouadio Désiré (CLI-CI-001)',
              });
              setView('client');
            }}
            className={`px-3.5 py-2 rounded-lg transition ${
              view === 'client' ? 'bg-[#C9A227] text-[#0A1F44] font-bold' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            Espace Client
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentRole({
                role: 'fondateur',
                domaine: null,
                clientId: null,
                nom: 'KOUASSI FREJUS (Fondateur)',
              });
              setView('dashboard');
            }}
            className={`px-3.5 py-2 rounded-lg transition ${
              view === 'dashboard' ? 'bg-[#C9A227] text-[#0A1F44] font-bold' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            Back-Office EPF
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg hover:bg-white/10"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A1F44] border-t border-white/10 px-4 py-3 space-y-2 text-sm">
          <button
            type="button"
            onClick={() => { setView('public'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/10"
          >
            Portail Public
          </button>
          <button
            type="button"
            onClick={() => { setDevisStep(1); setView('devis_form'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/10"
          >
            Demander un Devis (3 étapes)
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentRole({ role: 'client', domaine: null, clientId: 'cli-001', nom: 'M. Yao Kouadio Désiré (CLI-CI-001)' });
              setView('client');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/10"
          >
            Espace Client Sécurisé
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentRole({ role: 'fondateur', domaine: null, clientId: null, nom: 'KOUASSI FREJUS (Fondateur)' });
              setView('dashboard');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/10"
          >
            Back-Office Fondateurs &amp; Experts
          </button>
        </div>
      )}
    </header>
  );

  // --------------------------------------------------------------------------
  // RENDU : 1. PORTAIL PUBLIC (RÈGLE 1 : AUCUN PRIX AFFICHÉ)
  // --------------------------------------------------------------------------
  const renderPublicPortal = () => (
    <div className="bg-[#F8FAFC] text-slate-800">
      <section id="hero" className="bg-gradient-to-br from-[#0A1F44] via-[#0E2A5C] to-[#0A1F44] text-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C9A227]/50 text-xs font-semibold text-[#C9A227]">
              <ShieldCheck className="w-4 h-4" />
              <span>EXPERTISE PRO FORMA • CÔTE D’IVOIRE</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight">
              Conseiller, Former, Accompagner, <span className="text-[#C9A227]">Bâtir ensemble</span>
            </h1>
            <p className="text-slate-200 text-base md:text-lg max-w-2xl leading-relaxed">
              Cabinet pluridisciplinaire dédié à la structuration des organisations, à l’ingénierie financière et de formation, et au développement agropastoral en Côte d’Ivoire. Chaque intervention fait l’objet d’un cadrage sur mesure et d’un devis personnalisé.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => { setDevisStep(1); setView('devis_form'); }}
                className="px-6 py-3.5 rounded-xl bg-[#C9A227] text-[#0A1F44] font-extrabold text-sm hover:bg-amber-400 transition flex items-center gap-2 shadow-lg"
              >
                <span>Demander un devis personnalisé</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#domaines"
                className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/15 transition"
              >
                Découvrir nos 4 domaines
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 backdrop-blur border border-white/15 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs uppercase tracking-wider text-[#C9A227] font-bold">
                Ingénierie de Service EPF
              </span>
              <span className="text-xs text-slate-300">Réponse sous 24h</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>Devis calibrés selon votre périmètre réel (zéro grille tarifaire standardisée en ligne).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>Suivi des jalons, livrables PDF et paiements Mobile Money (Wave, Orange Money, MTN MoMo).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>Couverture nationale : Yamoussoukro, Abidjan, Bouaké, Korhogo et régions.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="domaines" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">Pôles de compétence</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F44] mt-1">
            Nos 4 Domaines d’Expertise
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOMAINES.map((dom) => {
            const IconComp = dom.icon;
            return (
              <div
                key={dom.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-[#C9A227] transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0A1F44] text-[#C9A227] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1F44]">{dom.nom}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{dom.description}</p>
                </div>
                <ul className="space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                  {dom.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section id="offres" className="bg-white border-y border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">Formats d’intervention</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F44] mt-1">
                Nos 4 Offres Phares (Sur Devis)
              </h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#0A1F44] text-[#C9A227]">
              Devis personnalisé après cadrage
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFRES_PHARES.map((offre) => (
              <div
                key={offre.id}
                className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0A1F44] text-[#C9A227] mb-3">
                    {offre.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-[#0A1F44] mb-2">{offre.titre}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{offre.description}</p>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-500 mb-2">Livrables clés</div>
                  <ul className="space-y-1 text-xs text-slate-700 mb-4">
                    {offre.livrables.map((liv) => (
                      <li key={liv} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0A1F44] shrink-0" />
                        <span>{liv}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setDevisForm((prev) => ({ ...prev, offre_demandee: offre.titre }));
                      setDevisStep(1);
                      setView('devis_form');
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#0A1F44] text-white text-xs font-bold hover:bg-[#13326b] transition"
                  >
                    Solliciter un devis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="fondateurs" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">Gouvernance</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F44] mt-1">
            Nos 4 Associés Fondateurs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FONDATEURS.map((f) => (
            <div
              key={f.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 shadow-sm"
            >
              <PortraitFondateur fondateur={f} />
              <div>
                <div className="text-[11px] font-bold uppercase text-[#C9A227]">{f.role}</div>
                <h3 className="text-base font-extrabold text-[#0A1F44]">{f.nom}</h3>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">{f.titreOfficiel}</p>
                <span className="inline-block mt-2 text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                  Référent : {f.domaine}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contacts" className="max-w-7xl mx-auto pb-16 px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-[#0A1F44] text-white rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs uppercase text-[#C9A227] font-bold">Téléphones &amp; WhatsApp</div>
              <div className="text-sm font-semibold mt-1">+225 07 07 97 10 22</div>
              <div className="text-sm font-semibold">+225 07 57 79 14 14</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs uppercase text-[#C9A227] font-bold">Implantation</div>
              <div className="text-sm mt-1">Yamoussoukro &amp; Abidjan, Côte d’Ivoire</div>
              <div className="text-xs text-slate-300 mt-0.5">Interventions nationales</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs uppercase text-[#C9A227] font-bold">Devis &amp; Orientation</div>
              <div className="text-sm mt-1">contact@expertiseproforma.ci</div>
              <button
                type="button"
                onClick={() => { setDevisStep(1); setView('devis_form'); }}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A227] hover:underline"
              >
                <span>Ouvrir le tunnel en 3 étapes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <ArborescenceInteractive onNavigateAction={handleTreeNavigation} currentRole={currentRole} />
      </section>
    </div>
  );

  // --------------------------------------------------------------------------
  // RENDU : 2. TUNNEL DE DEMANDE DE DEVIS EN 3 ÉTAPES (ZÉRO PRIX PUBLIC)
  // --------------------------------------------------------------------------
  const renderDevisForm = () => (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 md:p-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase text-[#C9A227]">Cadrage Sur Mesure (Sans tarif public)</span>
            <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F44]">
              Demande de Devis — Tunnel en 3 Étapes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setView('public')}
            className="text-xs font-semibold text-slate-500 hover:text-[#0A1F44]"
          >
            ← Retour au portail
          </button>
        </div>

        {devisStep <= 3 && (
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center w-full">
                <div
                  className={`w-8 h-8 rounded-full text-xs font-extrabold flex items-center justify-center ${
                    devisStep >= stepNum ? 'bg-[#0A1F44] text-[#C9A227]' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${devisStep > stepNum ? 'bg-[#C9A227]' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmitDemande} className="space-y-5">
          {devisStep === 1 && (
            <div className="space-y-4">
              <h3 className="font-bold text-[#0A1F44] text-base">Étape 1 : Identification de la structure</h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Domaine d’expertise *</label>
                <select
                  value={devisForm.domaine}
                  onChange={(e) => setDevisForm({ ...devisForm, domaine: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  {DOMAINES.map((d) => (
                    <option key={d.id} value={d.nom}>{d.nom}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Entreprise / Organisation *</label>
                  <input
                    type="text"
                    required
                    value={devisForm.entreprise}
                    onChange={(e) => setDevisForm({ ...devisForm, entreprise: e.target.value })}
                    placeholder="Ex: Société Ivoire Agro"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Secteur d’activité</label>
                  <input
                    type="text"
                    value={devisForm.secteur}
                    onChange={(e) => setDevisForm({ ...devisForm, secteur: e.target.value })}
                    placeholder="Ex: Transformation agricole"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Localisation (Ville / Commune) *</label>
                  <input
                    type="text"
                    required
                    value={devisForm.localisation}
                    onChange={(e) => setDevisForm({ ...devisForm, localisation: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nom &amp; fonction du demandeur *</label>
                  <input
                    type="text"
                    required
                    value={devisForm.demandeur_nom}
                    onChange={(e) => setDevisForm({ ...devisForm, demandeur_nom: e.target.value })}
                    placeholder="Ex: M. Koné Ibrahim, Directeur"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setDevisStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-[#0A1F44] text-white text-sm font-bold flex items-center gap-2 hover:bg-[#13326b]"
                >
                  <span>Étape suivante</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {devisStep === 2 && (
            <div className="space-y-4">
              <h3 className="font-bold text-[#0A1F44] text-base">Étape 2 : Qualification &amp; Coordonnées</h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Format d’intervention souhaité</label>
                <select
                  value={devisForm.offre_demandee}
                  onChange={(e) => setDevisForm({ ...devisForm, offre_demandee: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                >
                  {OFFRES_PHARES.map((o) => (
                    <option key={o.id} value={o.titre}>{o.titre}</option>
                  ))}
                  <option value="Mission sur mesure">Mission sur mesure</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone *</label>
                  <input
                    type="tel"
                    required
                    value={devisForm.telephone}
                    onChange={(e) => setDevisForm({ ...devisForm, telephone: e.target.value })}
                    placeholder="+225 07..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    value={devisForm.whatsapp}
                    onChange={(e) => setDevisForm({ ...devisForm, whatsapp: e.target.value })}
                    placeholder="+225 07..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email professionnel *</label>
                  <input
                    type="email"
                    required
                    value={devisForm.email}
                    onChange={(e) => setDevisForm({ ...devisForm, email: e.target.value })}
                    placeholder="nom@entreprise.ci"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-between pt-3">
                <button
                  type="button"
                  onClick={() => setDevisStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevisStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-[#0A1F44] text-white text-sm font-bold flex items-center gap-2 hover:bg-[#13326b]"
                >
                  <span>Étape suivante</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {devisStep === 3 && (
            <div className="space-y-4">
              <h3 className="font-bold text-[#0A1F44] text-base">Étape 3 : Cahier des charges &amp; Validation</h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description du besoin *</label>
                <textarea
                  rows={3}
                  required
                  value={devisForm.description_besoin}
                  onChange={(e) => setDevisForm({ ...devisForm, description_besoin: e.target.value })}
                  placeholder="Décrivez le contexte, les enjeux ou les difficultés rencontrées..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Résultat attendu *</label>
                <input
                  type="text"
                  required
                  value={devisForm.resultat_attendu}
                  onChange={(e) => setDevisForm({ ...devisForm, resultat_attendu: e.target.value })}
                  placeholder="Ex: Business plan bancable, manuel RH, audit validé..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Délai souhaité</label>
                  <input
                    type="text"
                    value={devisForm.delai_souhaite}
                    onChange={(e) => setDevisForm({ ...devisForm, delai_souhaite: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pièce jointe (PDF / Image)</label>
                  <input
                    type="text"
                    value={devisForm.piece_jointe_nom}
                    onChange={(e) => setDevisForm({ ...devisForm, piece_jointe_nom: e.target.value })}
                    placeholder="Ex: Cahier_Charges_2026.pdf"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2.5 text-xs text-slate-600 pt-1">
                <input
                  type="checkbox"
                  checked={devisForm.consentement_rgpd}
                  onChange={(e) => setDevisForm({ ...devisForm, consentement_rgpd: e.target.checked })}
                  className="mt-0.5 rounded border-slate-300"
                />
                <span>
                  J’accepte que les informations transmises soient traitées confidentiellement par EXPERTISE PRO FORMA (RGPD) pour établir ma proposition de mission.
                </span>
              </label>

              <div className="flex justify-between pt-3">
                <button
                  type="button"
                  onClick={() => setDevisStep(2)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#C9A227] text-[#0A1F44] text-sm font-extrabold flex items-center gap-2 hover:bg-amber-400"
                >
                  <span>Soumettre la demande</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {devisStep === 4 && (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0A1F44]">Demande de devis enregistrée</h3>
              <p className="text-sm text-slate-600">
                Référence de suivi : <span className="font-mono font-bold text-[#0A1F44]">{lastCreatedRef}</span>
              </p>
              <button
                type="button"
                onClick={() => { setDevisStep(1); setView('public'); }}
                className="px-5 py-2.5 rounded-xl bg-[#0A1F44] text-white text-xs font-bold"
              >
                Revenir au portail public
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );

  // --------------------------------------------------------------------------
  // RENDU : 3. ESPACE CLIENT SÉCURISÉ (CLOISONNEMENT RÈGLE 4 + MOBILE MONEY)
  // --------------------------------------------------------------------------
  const renderClientSpace = () => {
    const clientDossiers = data.dossiers.filter(
      (d) => currentRole.role !== 'client' || d.client_id === currentRole.clientId
    );
    const activeDossier =
      clientDossiers.find((d) => d.id === selectedClientDossierId) || clientDossiers[0] || null;
    const activeFacture = activeDossier
      ? data.factures.find((f) => f.dossier_id === activeDossier.id)
      : null;
    const dossierDocs = activeDossier
      ? data.documents.filter((doc) => doc.dossier_id === activeDossier.id)
      : [];
    const dossierMessages = activeDossier
      ? data.messages.filter((m) => m.dossier_id === activeDossier.id)
      : [];

    return (
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0A1F44] text-[#C9A227]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#0A1F44]">Espace Client Sécurisé (Cloisonnement RLS)</h2>
              <p className="text-xs text-slate-500">
                Connecté en tant que : <span className="font-semibold text-[#0A1F44]">{currentRole.nom}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {data.clients.map((cli) => (
              <button
                key={cli.id}
                type="button"
                onClick={() => {
                  setCurrentRole({
                    role: 'client',
                    domaine: null,
                    clientId: cli.id,
                    nom: `${cli.contact_nom} (${cli.code_client})`,
                  });
                  const firstDos = data.dossiers.find((d) => d.client_id === cli.id);
                  if (firstDos) setSelectedClientDossierId(firstDos.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  currentRole.clientId === cli.id
                    ? 'bg-[#0A1F44] text-[#C9A227] border-[#0A1F44]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cli.code_client}
              </button>
            ))}
          </div>
        </div>

        {!activeDossier ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
            Aucun dossier actif n’est encore ouvert pour ce compte client (Règle 2 : un dossier n’est créé que si Devis = « Accepté » et Acompte confirmé = true).
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#C9A227]">{activeDossier.reference}</span>
                    <h3 className="text-lg font-extrabold text-[#0A1F44] mt-0.5">{activeDossier.titre}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Domaine : <strong>{activeDossier.domaine}</strong> • Référent : <strong>{activeDossier.expert_referent}</strong>
                    </p>
                  </div>
                  <JaugeAvancement pct={activeDossier.avancement_pct} />
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => handleDownloadDossierPdf(activeDossier)}
                    className="px-4 py-2 rounded-xl bg-[#0A1F44] text-[#C9A227] text-xs font-extrabold inline-flex items-center gap-2 hover:bg-[#13326b]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Télécharger PDF du Dossier &amp; Jalons</span>
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  <h4 className="text-xs font-bold uppercase text-slate-500">Chronologie des 4 Jalons</h4>
                  {activeDossier.jalons.map((jalon) => (
                    <div
                      key={jalon.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#0A1F44]">
                          Jalon {jalon.ordre} : {jalon.titre}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{jalon.description}</p>
                        <div className="text-[11px] text-slate-400 mt-1">Échéance : {jalon.date_cible}</div>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          jalon.statut === 'Terminé'
                            ? 'bg-emerald-100 text-emerald-800'
                            : jalon.statut === 'En cours'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {jalon.statut}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h4 className="text-sm font-extrabold text-[#0A1F44] mb-3 flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-[#C9A227]" />
                  <span>Livrables &amp; Documents PDF Téléchargeables</span>
                </h4>
                {dossierDocs.length === 0 ? (
                  <p className="text-xs text-slate-500">Aucun document déposé pour le moment.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {dossierDocs.map((doc) => (
                      <div key={doc.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-[#0A1F44]">{doc.titre}</div>
                          <div className="text-slate-500">{doc.categorie} • {doc.taille} • {doc.date}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadDeliverablePdf(doc, activeDossier)}
                          className="px-3 py-1.5 rounded-lg bg-[#0A1F44] text-white font-semibold flex items-center gap-1.5 hover:bg-[#13326b]"
                        >
                          <Download className="w-3.5 h-3.5 text-[#C9A227]" />
                          <span>PDF</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {activeFacture && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-[#0A1F44] flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#C9A227]" />
                      <span>Situation Financière ({activeFacture.numero_facture})</span>
                    </h4>
                    <button
                      type="button"
                      onClick={() => handleDownloadFacturePdf(activeFacture)}
                      className="px-3 py-1.5 rounded-lg bg-[#0A1F44] text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C9A227]" />
                      <span>PDF</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
                    <div>
                      <div className="text-[11px] text-slate-500">Total</div>
                      <div className="text-xs font-extrabold text-[#0A1F44]">{formatFCFA(activeFacture.montant_total)}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Payé</div>
                      <div className="text-xs font-extrabold text-emerald-700">{formatFCFA(activeFacture.montant_paye)}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Reste</div>
                      <div className="text-xs font-extrabold text-amber-700">
                        {formatFCFA(activeFacture.montant_total - activeFacture.montant_paye)}
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleMobilePayment} className="space-y-3 pt-1">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">Opérateur</label>
                        <select
                          value={paymentOperator}
                          onChange={(e) => setPaymentOperator(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                        >
                          <option value="Wave">Wave</option>
                          <option value="Orange Money">Orange Money</option>
                          <option value="MTN MoMo">MTN MoMo</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">Montant (FCFA)</label>
                        <input
                          type="number"
                          min="1000"
                          step="500"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Numéro Mobile Money</label>
                      <input
                        type="tel"
                        value={paymentPhone}
                        onChange={(e) => setPaymentPhone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-[#0A1F44] text-[#C9A227] text-xs font-extrabold hover:bg-[#13326b]"
                    >
                      Enregistrer un règlement {paymentOperator}
                    </button>
                  </form>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h4 className="text-sm font-extrabold text-[#0A1F44] flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#C9A227]" />
                  <span>Messagerie Dédiée ({activeDossier.reference})</span>
                </h4>
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {dossierMessages.map((m) => (
                    <div key={m.id} className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs">
                      <div className="flex items-center justify-between font-bold text-[#0A1F44]">
                        <span>{m.expediteur_nom}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                          {m.expediteur_role}
                        </span>
                      </div>
                      <p className="text-slate-700 mt-1">{m.contenu}</p>
                      <div className="text-[10px] text-slate-400 mt-1">{m.date}</div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    placeholder="Écrire un message à l’équipe EPF..."
                    className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-[#C9A227] text-[#0A1F44] font-bold text-xs flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Envoyer</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // RENDU : 4. BACK-OFFICE FONDATEURS & EXPERTS (RÈGLES 2, 3 & 4)
  // --------------------------------------------------------------------------
  const renderDashboard = () => {
    const menus = ['Tableau de bord', 'Devis', 'Dossiers', 'Facturation', 'Utilisateurs'];

    return (
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-[#0A1F44] text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#C9A227]">
              Gouvernance &amp; Cloisonnement RBAC (Règle 4)
            </div>
            <h2 className="text-lg font-extrabold mt-0.5">Back-Office EPF SUITE — {currentRole.nom}</h2>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => setCurrentRole({ role: 'fondateur', domaine: null, clientId: null, nom: 'KOUASSI FREJUS (Fondateur)' })}
              className={`px-3 py-1.5 rounded-lg font-bold ${
                currentRole.role === 'fondateur' ? 'bg-[#C9A227] text-[#0A1F44]' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Fondateur (Accès Total)
            </button>
            <button
              type="button"
              onClick={() => setCurrentRole({ role: 'expert', domaine: 'Agro-Pastorale', clientId: null, nom: 'KONAN MATHURIN (Expert Agro-Pastorale)' })}
              className={`px-3 py-1.5 rounded-lg font-bold ${
                currentRole.role === 'expert' && currentRole.domaine === 'Agro-Pastorale'
                  ? 'bg-[#C9A227] text-[#0A1F44]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Expert Agro-Pastorale
            </button>
            <button
              type="button"
              onClick={() => setCurrentRole({ role: 'expert', domaine: 'Finance-Comptabilité', clientId: null, nom: 'KOUAKOU MATHIAS (Expert Finance)' })}
              className={`px-3 py-1.5 rounded-lg font-bold ${
                currentRole.role === 'expert' && currentRole.domaine === 'Finance-Comptabilité'
                  ? 'bg-[#C9A227] text-[#0A1F44]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Expert Finance
            </button>
            <button
              type="button"
              onClick={() => setCurrentRole({ role: 'expert', domaine: 'Ingénierie de Formation', clientId: null, nom: 'Mme SOUMAHORO KOROTOUMOU (Expert Formation)' })}
              className={`px-3 py-1.5 rounded-lg font-bold ${
                currentRole.role === 'expert' && currentRole.domaine === 'Ingénierie de Formation'
                  ? 'bg-[#C9A227] text-[#0A1F44]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Expert Formation
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {menus.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setActiveMenu(m)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                activeMenu === m
                  ? 'bg-[#0A1F44] text-[#C9A227] border-[#0A1F44]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {activeMenu === 'Tableau de bord' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-xs font-semibold text-slate-500">Offre de Lancement (Max 3)</div>
                <div className="text-2xl font-black text-[#0A1F44] mt-1">
                  {promoSlotsUsed} / 3 {promoBloquee ? '(BLOQUÉ)' : ''}
                </div>
                <div className="text-[11px] text-amber-700 font-semibold mt-1">Remise 20 % à 30 %</div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-xs font-semibold text-slate-500">Demandes Entrantes</div>
                <div className="text-2xl font-black text-[#0A1F44] mt-1">{data.demandes.length}</div>
                <div className="text-[11px] text-slate-500 mt-1">Tunnel 3 étapes</div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-xs font-semibold text-slate-500">Dossiers Actifs (Visibles)</div>
                <div className="text-2xl font-black text-[#0A1F44] mt-1">{dossiersVisibles.length}</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-1">Devis Accepté + Acompte OK</div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-xs font-semibold text-slate-500">Encaissements Confirmés</div>
                <div className="text-xl font-black text-[#0A1F44] mt-1">
                  {formatFCFA(data.paiements.reduce((acc, p) => acc + p.montant, 0))}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Wave • Orange • MTN MoMo</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-[#0A1F44] text-base">
                  Bénéficiaires de l’Offre de Lancement (Règle 3 : Limite stricte 3 clients)
                </h3>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                  {promoSlotsUsed}/3 attribuées
                </span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {data.promo_lancement.map((slot) => (
                  <div key={slot.slot_numero} className="py-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-[#0A1F44]">Slot #{slot.slot_numero} : {slot.entreprise}</span>
                      <span className="text-slate-500 ml-2">({slot.devis_numero})</span>
                    </div>
                    <span className="font-bold text-emerald-700">Remise appliquée : -{slot.taux_remise} %</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeMenu === 'Devis' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateDevis} className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Client</label>
                <select
                  value={newDevisClientId}
                  onChange={(e) => setNewDevisClientId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                >
                  {data.clients.map((c) => (
                    <option key={c.id} value={c.id}>{c.entreprise}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Objet de la mission</label>
                <input
                  type="text"
                  required
                  value={newDevisObjet}
                  onChange={(e) => setNewDevisObjet(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Montant brut (FCFA)</label>
                <input
                  type="number"
                  min="100000"
                  step="50000"
                  value={newDevisMontant}
                  onChange={(e) => setNewDevisMontant(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Remise Lancement ({promoSlotsUsed}/3)
                </label>
                <select
                  disabled={promoBloquee}
                  value={promoBloquee ? 0 : newDevisPromoPct}
                  onChange={(e) => setNewDevisPromoPct(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs disabled:bg-slate-100"
                >
                  <option value={0}>Aucune (0%)</option>
                  <option value={20}>20 % (Offre Lancement)</option>
                  <option value={25}>25 % (Offre Lancement)</option>
                  <option value={30}>30 % (Offre Lancement)</option>
                </select>
              </div>
              <button
                type="submit"
                className="py-2.5 px-4 rounded-xl bg-[#0A1F44] text-[#C9A227] text-xs font-extrabold hover:bg-[#13326b]"
              >
                + Émettre un devis
              </button>
            </form>

            <div className="space-y-4">
              {devisVisibles.map((dv) => {
                const canCreateDossier = dv.statut === 'Accepté' && dv.acompte_confirme;
                const alreadyCreated = data.dossiers.some((d) => d.devis_id === dv.id);

                return (
                  <div key={dv.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#C9A227]">{dv.numero_devis}</span>
                        <h4 className="font-extrabold text-[#0A1F44] text-sm">{dv.entreprise}</h4>
                        <p className="text-xs text-slate-600">{dv.objet} • Domaine : <strong>{dv.domaine}</strong></p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-black text-[#0A1F44]">{formatFCFA(dv.total_ttc)}</div>
                          <div className="text-[11px] text-slate-500">
                            Acompte requis : {formatFCFA(dv.acompte_requis)}
                            {dv.remise_lancement_pct > 0 ? ` • Remise -${dv.remise_lancement_pct}%` : ''}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadDevisPdf(dv)}
                          className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0A1F44] text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <Download className="w-4 h-4 text-[#C9A227]" />
                          <span>PDF Devis</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="font-semibold text-slate-600">Statut :</label>
                        <select
                          value={dv.statut}
                          onChange={(e) => handleUpdateDevisStatus(dv.id, e.target.value)}
                          className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold"
                        >
                          {STATUTS_DEVIS.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>

                        {dv.acompte_confirme ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Acompte confirmé</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleConfirmAcompte(dv.id)}
                            className="px-3 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold hover:bg-amber-200"
                          >
                            Confirmer l’acompte
                          </button>
                        )}
                      </div>

                      {alreadyCreated ? (
                        <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 font-bold">
                          Dossier déjà généré
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleCreateDossierFromDevis(dv)}
                          className={`px-4 py-1.5 rounded-lg font-extrabold flex items-center gap-1.5 ${
                            canCreateDossier
                              ? 'bg-[#0A1F44] text-[#C9A227] hover:bg-[#13326b]'
                              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {canCreateDossier ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          <span>Créer le dossier (Règle 2)</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeMenu === 'Dossiers' && (
          <div className="space-y-4">
            {dossiersVisibles.map((dos) => (
              <div key={dos.id} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#C9A227]">{dos.reference}</span>
                    <h4 className="text-base font-extrabold text-[#0A1F44]">{dos.titre}</h4>
                    <p className="text-xs text-slate-600">
                      {dos.entreprise} • Pôle : <strong>{dos.domaine}</strong> • Référent : <strong>{dos.expert_referent}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleDownloadDossierPdf(dos)}
                      className="px-3.5 py-2 rounded-xl bg-[#0A1F44] text-[#C9A227] text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>PDF Suivi</span>
                    </button>
                    <JaugeAvancement pct={dos.avancement_pct} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {dos.jalons.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => handleToggleJalon(dos.id, j.id)}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#C9A227] text-left transition"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#0A1F44]">
                        <span>Jalon {j.ordre}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full ${
                            j.statut === 'Terminé'
                              ? 'bg-emerald-100 text-emerald-800'
                              : j.statut === 'En cours'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {j.statut}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-slate-800 mt-1.5">{j.titre}</div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{j.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeMenu === 'Facturation' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-[#0A1F44] text-sm">Factures Clients (Visibles)</h3>
              {facturesVisibles.map((fac) => (
                <div key={fac.id} className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-extrabold text-[#0A1F44]">{fac.numero_facture} ({fac.dossier_ref})</div>
                    <div className="text-slate-600">{fac.entreprise}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-bold text-[#0A1F44]">Total : {formatFCFA(fac.montant_total)}</div>
                      <div className="text-emerald-700 font-semibold">Payé : {formatFCFA(fac.montant_paye)}</div>
                      <div className="text-amber-700 font-bold">
                        Reste : {formatFCFA(fac.montant_total - fac.montant_paye)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadFacturePdf(fac)}
                      className="px-3.5 py-2 rounded-xl bg-[#0A1F44] text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4 text-[#C9A227]" />
                      <span>PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-[#0A1F44] text-sm">Journal des Paiements Mobile Money</h3>
              {data.paiements.map((p) => (
                <div key={p.id} className="p-3 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#0A1F44]">{p.operateur} • {p.reference_tx}</div>
                    <div className="text-slate-500">{p.numero_payeur} • {p.paid_at}</div>
                  </div>
                  <div className="font-extrabold text-emerald-700">{formatFCFA(p.montant)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeMenu === 'Utilisateurs' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#0A1F44] text-base">
                  Schéma SQL Supabase Complet (10 Tables + Triggers Règle 2 + RLS)
                </h3>
                <p className="text-xs text-slate-500">
                  Prêt à être exécuté dans l’éditeur SQL de votre projet Supabase.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopySql}
                className="px-4 py-2 rounded-xl bg-[#0A1F44] text-[#C9A227] text-xs font-bold flex items-center gap-2 hover:bg-[#13326b]"
              >
                {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSql ? 'SQL Copié' : 'Copier le script SQL'}</span>
              </button>
            </div>
            <pre className="bg-slate-900 text-slate-100 text-xs p-4 rounded-xl overflow-x-auto max-h-96">
              <code>{SUPABASE_SQL_SCHEMA}</code>
            </pre>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans">
      {renderNavbar()}

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-red-700' : 'bg-[#0A1F44] border border-[#C9A227]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-amber-200 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <main className="flex-1">
        {view === 'public' && renderPublicPortal()}
        {view === 'devis_form' && renderDevisForm()}
        {view === 'client' && renderClientSpace()}
        {view === 'dashboard' && renderDashboard()}
      </main>

      <footer className="bg-[#0A1F44] text-slate-300 border-t border-white/10 py-6 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-extrabold text-white">EPF SUITE</span> — EXPERTISE PRO FORMA (Côte d’Ivoire)
          </div>
          <div className="text-slate-400">
            Zéro tarif public • Verrou dossier • Offre lancement 3/3 • RBAC/RLS • Export PDF
          </div>
        </div>
      </footer>
    </div>
  );
}

const rootElement = document.getElementById('root');
ReactDOM.createRoot(rootElement).render(<App />);
