'use client';

import { motion , type Variants} from 'framer-motion';
import {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Scale,
  LayoutDashboard,
  Check,
  ArrowRight,
  ChevronRight,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import { useMemo } from 'react';
import { SERVICES } from '@/lib/constants';
import { useRouter } from '@/lib/router';
import { LuxurySectionDivider } from '@/components/ui/LuxurySectionDivider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Calculator,
  Network,
  Globe,
  Landmark,
  FileCheck,
  Search,
  TrendingUp,
  Scale,
  LayoutDashboard,
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const SERVICE_FAQS: Record<string, { q: string; a: string }[]> = {
  'creation-societes': [
    { q: 'Quelle forme juridique choisir pour mon activité ?', a: 'Le choix dépend de votre activité, du nombre d\'associés, de votre régime fiscal souhaité et de vos objectifs de croissance. SAS, SASU, SARL et EURL offrent chacune des avantages spécifiques. Nous analysons votre situation pour recommander la forme optimale.' },
    { q: 'Combien coûte la création d\'une société ?', a: 'Les coûts varient selon la forme juridique, la complexité de la structuration et les prestations incluses (rédaction des statuts, formalités, coordination bancaire). Nous établissons un devis personnalisé après audit de votre situation.' },
    { q: 'Quel est le délai de création ?', a: 'Le délai varie de quelques jours à plusieurs semaines selon la forme juridique, la juridiction et la complexité du dossier. Nous coordonnons l\'ensemble des démarches pour optimiser les délais.' },
  ],
  'structuration-fiscale': [
    { q: 'L\'optimisation fiscale est-elle légale ?', a: 'Oui, l\'optimisation fiscale légale est un droit reconnu par le Conseil d\'État. Elle consiste à utiliser les dispositifs prévus par la loi pour minimiser votre charge fiscale. Elle se distingue de l\'évasion et de la fraude fiscales, qui sont illégales.' },
    { q: 'Quelle est la différence entre optimisation fiscale et fraude fiscale ?', a: 'L\'optimisation fiscale utilise les mécanismes légaux existants (choix de forme juridique, régimes fiscaux, stratégies de rémunération). La fraude fiscale implique la dissimulation d\'informations ou l\'utilisation de mécanismes illégaux. OPTIMISE Strategy ne pratique que l\'optimisation légale.' },
    { q: 'Quels résultats puis-je espérer d\'une structuration fiscale ?', a: 'Les résultats varient selon votre situation. Ils peuvent inclure une réduction de la charge fiscale globale, une meilleure structuration des revenus, et une capacité de réinvestissement accrue. Chaque plan est personnalisé après audit complet.' },
  ],
  'holding-groupe': [
    { q: 'Quand créer une holding ?', a: 'La création d\'une holding est pertinente dès que vous possédez plusieurs sociétés, souhaitez réinvestir les bénéfices, préparez une transmission, ou cherchez à optimiser votre fiscalité de groupe. Elle devient particulièrement intéressante au-delà d\'un certain volume d\'activité.' },
    { q: 'Quels sont les avantages d\'une holding ?', a: 'Les principaux avantages incluent : le régime mère-fille (exonération des dividendes reçus), la capacité de réinvestissement, la protection patrimoniale, la facilitation de la transmission, et l\'optimisation de la rémunération globale du dirigeant.' },
    { q: 'Quelle forme de holding choisir ?', a: 'La SAS holding est la plus flexible et courante. Le choix dépend de votre situation personnelle, du nombre de sociétés à regrouper, et de vos objectifs fiscaux et patrimoniaux. Nous recommandons la forme la plus adaptée après analyse.' },
  ],
  'deploiement-international': [
    { q: 'Quelle juridiction choisir pour mon activité internationale ?', a: 'Le choix dépend de votre résidence fiscale, de la nature de votre activité, de vos flux commerciaux et de vos objectifs. Chaque situation est unique. Nous analysons l\'ensemble des paramètres pour recommander la ou les juridictions les plus cohérentes.' },
    { q: 'Faut-il une substance réelle dans chaque juridiction ?', a: 'Oui, la substance est un critère fondamental de conformité. Chaque structure doit avoir une réalité économique : bureaux, employés, décisions locales. Une structure sans substance expose à des risques fiscaux et juridiques importants.' },
    { q: 'Comment gérer la conformité multi-juridictions ?', a: 'La conformité implique le respect des obligations locales dans chaque pays (comptabilité, déclarations fiscales, KYC). Nous coordonnons l\'ensemble avec des partenaires locaux qualifiés et assurons le suivi des obligations internationales (CRS, FATCA).' },
  ],
  'comptes-bancaires': [
    { q: 'Pourquoi est-il difficile d\'ouvrir un compte bancaire professionnel ?', a: 'Les banques appliquent des critères stricts en matière de KYC (Know Your Customer) et de lutte anti-blanchiment. Les refus sont fréquents pour les nouvelles structures, les activités internationales ou les secteurs considérés à risque. Notre accompagnement améliore significativement vos chances.' },
    { q: 'Combien de temps prend l\'ouverture d\'un compte bancaire ?', a: 'Le délai varie de 2 à 8 semaines selon l\'établissement bancaire, la juridiction et la complexité de votre dossier. Nous préparons un dossier complet et ciblons les établissements les plus adaptés pour optimiser ce délai.' },
    { q: 'Que faire en cas de refus bancaire ?', a: 'Nous analysons les raisons du refus, optimisons votre dossier, et ciblons des établissements alternatifs. Il existe de nombreuses options : banques traditionnelles, néobanques, établissements spécialisés dans l\'international. Nous explorons toutes les pistes.' },
  ],
  'comptabilite-conformite': [
    { q: 'Quelle est la différence entre coordination comptable et expertise comptable ?', a: 'L\'expert-comptable établit les comptes et les déclarations. La coordination comptable que nous proposons consiste à piloter l\'ensemble des intervenants (expert-comptable, avocat, banque) pour assurer la cohérence entre votre structure juridique, votre fiscalité et votre comptabilité.' },
    { q: 'Quelles sont les obligations déclaratives à respecter ?', a: 'Les obligations varient selon la forme juridique, l\'activité et la juridiction. Elles incluent la liasse fiscale, la TVA, la CVAE/CFE, les déclarations de revenus, les obligations internationales (CRS, FATCA), et potentiellement d\'autres déclarations sectorielles.' },
    { q: 'Comment assurer la conformité en cas d\'évolution réglementaire ?', a: 'Nous assurons une veille réglementaire permanente et adaptons votre structuration si nécessaire. Les évolutions fiscales et juridiques sont analysées et intégrées dans votre stratégie pour maintenir la conformité et l\'optimisation.' },
  ],
  'audit-strategique': [
    { q: 'À quoi s\'attendre lors d\'un audit stratégique ?', a: 'L\'audit comprend une analyse complète de votre situation personnelle, fiscale, juridique et professionnelle. Nous identifions les forces, faiblesses et opportunités d\'optimisation, puis vous livrons un rapport détaillé avec des recommandations concrètes et un plan d\'action.' },
    { q: 'L\'audit stratégique est-il obligatoire avant de travailler avec vous ?', a: 'Non, mais il est fortement recommandé. Il permet d\'avoir une vision claire et complète de votre situation, d\'identifier les leviers d\'optimisation les plus pertinents, et de définir la stratégie la plus adaptée. C\'est le point de départ idéal.' },
    { q: 'Combien de temps dure un audit stratégique ?', a: 'La durée dépend de la complexité de votre situation. En général, l\'audit complet inclut la collecte d\'informations, l\'analyse approfondie et la remise du rapport avec recommandations. Le processus est mené dans un délai adapté à votre urgence.' },
  ],
  'developpement-business': [
    { q: 'En quoi l\'accompagnement business se distingue-t-il du conseil juridique ?', a: 'Notre accompagnement business est orienté croissance et scaling : stratégie de développement, structuration des process, mise en réseau. Le conseil juridique et fiscal reste à la charge de professionnels habilités, avec qui nous coordonnons les interventions.' },
    { q: 'Quels types d\'entreprises bénéficient de cet accompagnement ?', a: 'Les entreprises en forte croissance, celles qui cherchent à structurer leurs opérations, à passer à l\'échelle supérieure, ou à développer de nouveaux marchés. Cet accompagnement est particulièrement adapté aux entrepreneurs ambitieux avec un projet de croissance clair.' },
    { q: 'Comment mesurez-vous les résultats de l\'accompagnement ?', a: 'Nous définissons des KPIs dès le départ et assurons un reporting régulier. Les indicateurs peuvent inclure la croissance du CA, l\'optimisation des marges, la structuration des process, et l\'atteinte des objectifs fixés ensemble.' },
  ],
  'applications-logiciels-gestion': [
    { q: 'Ces outils remplacent-ils un expert-comptable ou un avocat ?', a: 'Non. Les outils proposés visent à améliorer votre organisation interne, votre suivi opérationnel et votre pilotage quotidien. Ils ne remplacent en aucun cas les obligations légales, fiscales ou comptables, ni les professionnels habilités qui en ont la charge.' },
    { q: 'À qui s\'adresse cet accompagnement digital ?', a: 'À tout entrepreneur, dirigeant ou structure souhaitant gagner en efficacité opérationnelle : suivi administratif plus clair, tableaux de bord adaptés, automatisation de tâches répétitives, ou meilleure organisation des processus internes. L\'accompagnement est calibré selon vos besoins réels.' },
    { q: 'Les outils sont-ils configurés selon mon activité ?', a: 'Oui. Chaque solution est analysée et paramétrée en fonction de la nature de votre activité, de vos flux, de vos équipes et de vos objectifs. Nous n\'imposons pas d\'outil générique : la recommandation et la configuration sont personnalisées à votre contexte.' },
  ],
  'tup-transmission-universelle-patrimoine': [
    { q: 'La TUP est-elle toujours la meilleure option pour absorber une filiale ?', a: 'Pas nécessairement. La TUP est pertinente lorsque la société cible est détenue à 100% par son associé unique. Chaque situation est étudiée au cas par cas : les implications fiscales, comptables et sociales doivent être analysées avant toute décision. D\'autres mécanismes peuvent s\'avérer plus adaptés selon la structure.' },
    { q: 'Quelles sont les conditions pour réaliser une TUP ?', a: 'La TUP nécessite que la société absorbée soit détenue à 100% par l\'associé unique. L\'opération implique une dissolution sans liquidation de la société absorbée, avec transmission universelle de l\'ensemble de son patrimoine (actifs, passifs, contrats) à l\'associé unique. Des formalités spécifiques doivent être respectées.' },
    { q: 'Quels sont les impacts fiscaux d\'une TUP ?', a: 'Les impacts fiscaux varient selon la situation : régime de faveur possible sous conditions, traitement de l\'IS, TVA, droits d\'enregistrement. Une analyse approfondie par des professionnels habilités est indispensable avant toute opération. Nous coordonnons cette analyse avec vos conseils fiscaux.' },
  ],
};

interface ServiceDetailPageProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { navigate, goBack } = useRouter();
  const service = SERVICES.find((s) => s.slug === slug);

  // Calculate reading time (~200 words/min French)
  const readingTime = useMemo(() => {
    if (!service) return '';
    const allText = [
      ...service.problems,
      ...service.whatWeDo,
      ...service.process,
      ...service.deliverables,
      service.complianceNote,
    ].join(' ');
    const words = allText.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `~${minutes} min de lecture`;
  }, [service]);

  if (!service) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="font-serif text-4xl text-foreground">Service introuvable</h1>
          <p className="mt-4 text-muted-foreground">
            Le service que vous recherchez n&apos;existe pas.
          </p>
          <button
            onClick={goBack}
            className="mt-8 inline-flex items-center gap-2 text-gold font-medium hover:gap-3 transition-all"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span>Retour</span>
          </button>
        </div>
      </main>
    );
  }

  const IconComponent = ICON_MAP[service.icon] || Building2;
  const faqs = SERVICE_FAQS[service.slug] || SERVICE_FAQS['audit-strategique'];

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-28 sm:py-36 overflow-hidden bg-[#0F0F0F]">
        {service.slug === 'creation-societes' && (
          <>
            {/* Mobile */}
            <img
              src="/images/creation-societes-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/creation-societes-bg.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
          </>
        )}
        {service.slug === 'developpement-business' && (
          <>
            {/* Mobile */}
            <img
              src="/images/business-scaling-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/business-scaling-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
          </>
        )}
        {service.slug === 'audit-strategique' && (
          <>
            {/* Mobile */}
            <img
              src="/images/audit-strategique-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/audit-strategique-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
          </>
        )}
        {service.slug === 'comptabilite-conformite' && (
          <>
            {/* Mobile */}
            <img
              src="/images/comptabilite-conformite-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/comptabilite-conformite-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
          </>
        )}
        {service.slug === 'comptes-bancaires' && (
          <>
            {/* Mobile */}
            <img
              src="/images/ouverture-bancaire-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.58) 0%, rgba(10,9,9,0.42) 45%, rgba(10,9,9,0.68) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/ouverture-bancaire-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.58) 0%, rgba(10,9,9,0.42) 45%, rgba(10,9,9,0.68) 100%)' }}
            />
          </>
        )}
        {service.slug === 'deploiement-international' && (
          <>
            {/* Mobile */}
            <img
              src="/images/deploiement-international-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.62) 0%, rgba(10,9,9,0.48) 45%, rgba(10,9,9,0.70) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/deploiement-international-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.62) 0%, rgba(10,9,9,0.48) 45%, rgba(10,9,9,0.70) 100%)' }}
            />
          </>
        )}
        {service.slug === 'holding-groupe' && (
          <>
            <img
              src="/images/holding-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <img
              src="/images/holding-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
          </>
        )}
        {service.slug === 'structuration-fiscale' && (
          <>
            <img
              src="/images/structuration-fiscale-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <img
              src="/images/structuration-fiscale-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
          </>
        )}
        {service.slug === 'tup-transmission-universelle-patrimoine' && (
          <>
            {/* Mobile */}
            <img
              src="/images/tup-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/tup-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
          </>
        )}
        {service.slug === 'applications-logiciels-gestion' && (
          <>
            {/* Mobile */}
            <img
              src="/images/applications-logiciels-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover sm:hidden"
            />
            <div
              className="pointer-events-none absolute inset-0 block sm:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
            {/* Desktop */}
            <img
              src="/images/applications-logiciels-desktop.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover sm:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, rgba(10,9,9,0.55) 0%, rgba(10,9,9,0.40) 45%, rgba(10,9,9,0.65) 100%)' }}
            />
          </>
        )}
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(184,146,42,0.05) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-2 text-sm text-muted-foreground mb-10"
          >
            <button
              onClick={() => navigate('')}
              className="hover:text-gold transition-colors duration-200"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-gold/50" />
            <button
              onClick={() => navigate('services')}
              className="hover:text-gold transition-colors duration-200"
            >
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-gold/50" />
            <span className="text-gold font-medium">{service.title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative inline-flex items-center justify-center mb-8">
              {/* Decorative circle behind icon */}
              <svg className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)]" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" stroke="url(#gold-grad)" strokeWidth="0.5" opacity="0.4" />
                <circle cx="50" cy="50" r="42" stroke="url(#gold-grad)" strokeWidth="0.3" opacity="0.25" />
                <defs>
                  <linearGradient id="gold-grad" x1="0" y1="0" x2="100" y2="100">
                    <stop offset="0%" stopColor="#B5892E" />
                    <stop offset="50%" stopColor="#D6B76A" />
                    <stop offset="100%" stopColor="#B5892E" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="relative w-20 h-20 rounded-2xl flex items-center justify-center bg-[#00000000]">
                <IconComponent className="w-10 h-10 text-gold" />
              </div>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extralight text-[#EDE8DF] tracking-tight leading-[1.06]">
              {service.title}
            </h1>
            <p className="mt-4 text-[11px] font-sans font-medium uppercase tracking-[0.22em] text-gold">{service.subtitle}</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.4))' }} />
              <div className="flex items-center gap-1.5 text-[#6B6358] text-xs font-light">
                <Clock className="w-3.5 h-3.5" />
                <span>{readingTime}</span>
              </div>
              <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.4))' }} />
            </div>
          </motion.div>
        </div>
      </section>
      {/* Main Content + Sidebar */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
            {/* Main Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex-1 min-w-0"
            >
              {/* Problèmes résolus */}
              <motion.section variants={fadeInUp} className="mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl mb-6 text-left ml-[0px] mr-[0px] text-[#b8922a] font-bold pt-[23px] pb-[23px]">
                  Problèmes résolus
                </h2>
                <ul className="space-y-4">
                  {service.problems.map((problem, idx) => (
                    <motion.li
                      key={idx}
                      variants={fadeInUp}
                    >
                      <div className="flex items-start gap-3 card-press rounded-lg p-2 -m-2">
                        <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gold mt-2.5" />
                        <span className="text-muted-foreground leading-relaxed text-[15px]">{problem}</span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.section>

              <LuxurySectionDivider />

              {/* Notre approche */}
              <motion.section variants={fadeInUp} className="mt-14 mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
                  Notre approche
                </h2>
                <ul className="space-y-4">
                  {service.whatWeDo.map((item, idx) => (
                    <motion.li
                      key={idx}
                      variants={fadeInUp}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 text-gold" />
                      </div>
                      <span className="text-muted-foreground leading-relaxed text-[15px]">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.section>

              <LuxurySectionDivider />

              {/* Processus détaillé */}
              <motion.section variants={fadeInUp} className="mt-14 mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-8">
                  Processus détaillé
                </h2>
                <div className="space-y-0">
                  {service.process.map((step, idx) => (
                    <motion.div
                      key={idx}
                      variants={fadeInUp}
                      className="flex items-start gap-5"
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center step-connector-dot">
                          <span className="text-sm font-serif font-semibold text-gold">{idx + 1}</span>
                        </div>
                        {idx < service.process.length - 1 && (
                          <div className="w-px h-12 bg-gradient-to-b from-gold/30 to-gold/5 my-1" />
                        )}
                      </div>
                      <div className="pt-1.5 pb-8">
                        <p className="text-foreground font-medium text-sm mb-1">
                          Étape {idx + 1}
                        </p>
                        <p className="text-muted-foreground leading-relaxed text-[15px]">{step}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              <LuxurySectionDivider />

              {/* Livrables */}
              <motion.section variants={fadeInUp} className="mt-14 mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-6">
                  Livrables
                </h2>
                <div className="glass-card rounded-xl card-hover-lift p-6 sm:p-8">
                  <ul className="space-y-4">
                    {service.deliverables.map((item, idx) => (
                      <motion.li
                        key={idx}
                        variants={fadeInScale}
                        className="flex items-center gap-3"
                      >
                        <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-muted-foreground text-[15px]">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.section>

              {/* Compliance Note */}
              <motion.section variants={fadeInUp} className="mb-14">
                <div className="card-gold-border rounded-xl p-6 sm:p-8 bg-gold-muted/20">
                  <div className="flex items-start gap-3">
                    <FileCheck className="flex-shrink-0 w-5 h-5 text-gold mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                        Conformité
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.complianceNote}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>

              <LuxurySectionDivider />

              {/* FAQ */}
              <motion.section variants={fadeInUp} className="mt-14 mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-8">
                  Questions fréquentes
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={idx}
                      value={`faq-${idx}`}
                      className="border-border/50"
                    >
                      <AccordionTrigger className="text-left text-[15px] text-foreground hover:text-gold transition-colors duration-200 py-4">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.section>
            </motion.div>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full lg:w-80 flex-shrink-0"
            >
              <div className="lg:sticky lg:top-28 space-y-6">
                {/* En résumé */}
                <div className="bg-card border border-border rounded-xl overflow-hidden card-gold-glow glass-card card-hover-lift">
                  <div className="bg-gradient-to-r from-gold/10 to-gold/5 px-6 py-4">
                    <h3 className="font-serif text-lg text-foreground">En résumé</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    {/* Pour qui */}
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                        Pour qui
                      </p>
                      <div className="border border-gold/25 rounded-lg p-3">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.who}
                        </p>
                      </div>
                    </div>

                    {/* Durée typique */}
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">
                        Durée typique
                      </p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gold/70" />
                        <span className="text-sm text-muted-foreground">
                          Sur devis après audit
                        </span>
                      </div>
                    </div>

                    {/* Processus */}
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-3">
                        Processus
                      </p>
                      <div className="space-y-3">
                        {service.process.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                              <span className="text-xs font-serif font-semibold text-gold">{idx + 1}</span>
                            </span>
                            <span className="text-sm text-muted-foreground leading-relaxed pt-0.5">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick CTA */}
                <div className="bg-charcoal rounded-xl noise-dark p-6">
                  <p className="text-white font-serif text-lg mb-2">
                    Un projet ?
                  </p>
                  <p className="text-white/50 text-xs font-light mb-5 leading-relaxed">
                    Discutons de votre situation lors d&apos;un premier échange confidentiel.
                  </p>
                  <button
                    onClick={() => navigate('contact')}
                    className="w-full btn-sweep btn-ripple bg-gold text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gold-light transition-colors duration-300"
                  >
                    Prendre rendez-vous
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
      {/* Final CTA */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="pb-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center glass-card rounded-xl card-hover-lift p-10 sm:p-14 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4">
              Discutons de votre projet
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
              Chaque situation est unique. Contactez-nous pour un premier échange
              confidentiel sur vos besoins et objectifs.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-lg font-medium hover:bg-gold/90 transition-colors duration-300 btn-sweep btn-ripple btn-gold-glow"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
