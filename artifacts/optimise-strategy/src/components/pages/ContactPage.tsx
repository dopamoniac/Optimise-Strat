'use client';

import { useState } from 'react';
import { motion, AnimatePresence , type Variants} from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  User,
  Briefcase,
  Target,
  MessageSquare,
  Send,
  Shield,
  Check,
  Clock,
  Mail,
  MapPin,
  Building2,
  Globe,
  Phone,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  CURRENT_STATUS_OPTIONS,
  REVENUE_RANGE_OPTIONS,
  OBJECTIVES_OPTIONS,
  TIMELINE_OPTIONS,
  BUDGET_OPTIONS,
} from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

// ---------- Zod Schema ----------
const leadSchema = z.object({
  // Honeypot
  honeypot: z.string().max(0),

  // Step 1: Identity
  firstName: z.string().min(2, 'Le prénom est requis'),
  lastName: z.string().min(2, 'Le nom est requis'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().optional(),
  country: z.string().optional(),

  // Step 2: Business Profile
  currentStatus: z.string().min(1, 'Veuillez sélectionner votre statut'),
  businessActivity: z.string().min(10, 'Décrivez brièvement votre activité'),
  revenueRange: z.string().min(1, 'Veuillez sélectionner une tranche'),
  countriesOfOperation: z.string().optional(),

  // Step 3: Objectives
  objectives: z.array(z.string()).min(1, 'Sélectionnez au moins un objectif'),
  timeline: z.string().min(1, 'Veuillez sélectionner un délai'),

  // Step 4: Message
  budgetRange: z.string().optional(),
  message: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Vous devez accepter les conditions' }),
  }),
});

type LeadFormData = z.infer<typeof leadSchema>;

// ---------- Step Config ----------
const STEPS = [
  { number: 1, label: 'Identité', icon: User },
  { number: 2, label: 'Profil', icon: Briefcase },
  { number: 3, label: 'Objectifs', icon: Target },
  { number: 4, label: 'Message', icon: MessageSquare },
];

// ---------- Trust Indicators ----------
const TRUST_INDICATORS = [
  'Audit confidentiel et sans engagement',
  'Réponse sous 24h',
  'Interlocuteur dédié',
  'Accompagnement personnalisé',
];

// ---------- Contact Info Cards ----------
const CONTACT_INFO = [
  {
    icon: Building2,
    title: 'Localisation',
    details: ['Londres & Nice', 'Interventions France & International'],
  },
  {
    icon: Clock,
    title: "Disponibilité",
    details: ['Lundi — Vendredi : 9h00 — 18h00', 'Réponse sous 24 à 48h ouvrées'],
  },
  {
    icon: Phone,
    title: 'WhatsApp',
    details: ['+44 7447 292535'],
    href: "https://wa.me/447447292535?text=Bonjour%20OPTIMISE%20Strategy%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20services.",
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['Optimisestrategyworld@gmail.com'],
  },
  {
    icon: Globe,
    title: 'Approche',
    details: ['Audit confidentiel', 'Accompagnement France & International'],
  },
];

// ---------- Animation Variants ----------
const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
    transition: { duration: 0.3 },
  }),
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

// ---------- PageHero ----------
function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative py-20 sm:py-28 text-center overflow-hidden bg-[#0F0F0F]">
      {/* Mobile */}
      <img
        src="/images/reserver-audit-mobile.webp"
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
        src="/images/reserver-audit-desktop.webp"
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
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 60%, rgba(184,146,42,0.05) 0%, transparent 70%)' }} />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <div className="mb-10 flex items-center justify-center gap-4">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.5))' }} />
            <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] text-gold">Contact</span>
            <div className="h-px w-10" style={{ background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.5))' }} />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-extralight tracking-tight leading-[1.06] text-[#EDE8DF]">
            {title}
          </h1>
          <p className="mt-7 text-sm font-light leading-[1.9] text-[#6B6358] max-w-xl mx-auto">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Main Component ----------
export default function ContactPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      honeypot: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      country: '',
      currentStatus: '',
      businessActivity: '',
      revenueRange: '',
      countriesOfOperation: '',
      objectives: [],
      timeline: '',
      budgetRange: '',
      message: '',
      consent: false as unknown as true,
    },
    mode: 'onBlur',
  });

  const watchedObjectives = watch('objectives') || [];
  const watchedConsent = watch('consent');

  const goNext = async () => {
    let valid = false;
    if (currentStep === 0) {
      valid = await trigger(['firstName', 'lastName', 'email']);
    } else if (currentStep === 1) {
      valid = await trigger(['currentStatus', 'businessActivity', 'revenueRange']);
    } else if (currentStep === 2) {
      valid = await trigger(['objectives', 'timeline']);
    }
    if (valid) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    }
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentStep((s) => s - 1);
  };

  const toggleObjective = (objective: string) => {
    const current = watchedObjectives.includes(objective)
      ? watchedObjectives.filter((o) => o !== objective)
      : [...watchedObjectives, objective];
    setValue('objectives', current, { shouldValidate: true });
  };

  const onSubmit = async (data: LeadFormData) => {
    // Anti-spam: if honeypot filled, silently succeed
    if (data.honeypot) {
      setIsSuccess(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone || undefined,
        country: data.country || undefined,
        currentStatus: data.currentStatus || undefined,
        businessActivity: data.businessActivity || undefined,
        revenueRange: data.revenueRange || undefined,
        countriesOfOperation: data.countriesOfOperation || undefined,
        objectives: data.objectives,
        timeline: data.timeline || undefined,
        budgetRange: data.budgetRange || undefined,
        message: data.message || undefined,
        consent: data.consent,
        honeypot: data.honeypot || '',
      };

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsSuccess(true);
        toast.success('Votre message a été envoyé avec succès.');
      } else {
        const errData = await res.json().catch(() => ({}));
        toast.error(errData.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch {
      toast.error('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg mx-auto px-4 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-serif text-3xl text-foreground mb-4">Demande envoyée</h2>
          <div className="w-12 h-[1px] mx-auto mb-6 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="text-muted-foreground text-lg font-light leading-relaxed mb-2">
            Merci pour votre confiance. Votre demande d&apos;audit stratégique a bien été enregistrée.
          </p>
          <p className="text-muted-foreground text-sm font-light">
            Notre équipe vous recontactera dans les 24 à 48 heures pour planifier votre consultation.
          </p>
        </motion.div>
      </div>
    );
  }

  // Render input field with consistent premium styling
  const renderField = (
    name: keyof LeadFormData,
    label: string,
    type: string = 'text',
    placeholder: string = '',
    required: boolean = true,
    component: 'input' | 'textarea' | 'select' = 'input',
    options?: string[]
  ) => {
    const error = errors[name]?.message;
    const isRequired = required && component !== 'textarea';

    return (
      <div className="space-y-2 form-group-focus-within rounded-lg border border-transparent p-[1px] transition-all duration-300">
        <Label className="text-sm text-foreground/80 font-light">
          {label}
          {isRequired && <span className="text-gold ml-1">*</span>}
        </Label>
        {component === 'input' && (
          <Input
            type={type}
            placeholder={placeholder}
            {...register(name)}
            className="bg-card border-border/40 rounded-sm text-sm h-11 font-light placeholder:text-muted-foreground/40 transition-all duration-300 hover:border-border input-luxury"
          />
        )}
        {component === 'textarea' && (
          <Textarea
            placeholder={placeholder}
            rows={4}
            {...register(name)}
            className="bg-card border-border/40 rounded-sm text-sm font-light placeholder:text-muted-foreground/40 resize-none transition-all duration-300 hover:border-border input-luxury"
          />
        )}
        {component === 'select' && options && (
          <select
            {...register(name)}
            defaultValue=""
            className="w-full bg-card border border-border/40 rounded-sm text-sm h-11 px-3 font-light text-foreground appearance-none cursor-pointer transition-all duration-300 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 hover:border-border input-luxury"
          >
            <option value="" disabled>
              Sélectionner...
            </option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-destructive font-light"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Réserver un audit stratégique"
        subtitle="Prenez rendez-vous avec un consultant pour analyser votre situation"
      />
      <section className="py-16 relative">
        <div className="absolute inset-0 pattern-dots pointer-events-none opacity-40" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ===== TRUST INDICATORS ===== */}
          <RevealOnScroll>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          >
            {TRUST_INDICATORS.map((item, i) => (
              <motion.div
                key={item}
                variants={fadeUp}
                custom={i}
                className="glass-card flex items-center gap-3 rounded-lg px-4 py-3 bg-[#0f0f0f] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a]"
              >
                <div className="w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-gold" />
                </div>
                <span className="text-sm text-foreground/80 font-light leading-snug">
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* ===== FORM (left 3 cols) ===== */}
            <div className="lg:col-span-3">
              {/* Step Indicator — premium with gold progress line */}
              <div className="flex items-center justify-center mb-12">
                {STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx === currentStep;
                  const isCompleted = idx < currentStep;

                  return (
                    <div key={step.number} className="flex items-center">
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 ${
                            isActive
                              ? 'bg-gold text-white shadow-lg shadow-gold/25 scale-110'
                              : isCompleted
                                ? 'bg-gold/10 text-gold border-2 border-gold/30'
                                : 'bg-card text-muted-foreground border-2 border-border/40'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Icon className="w-4 h-4" />
                          )}
                        </div>
                        <span
                          className={`text-xs font-light transition-colors duration-300 ${
                            isActive
                              ? 'text-gold font-medium'
                              : isCompleted
                                ? 'text-foreground'
                                : 'text-muted-foreground'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                      {idx < STEPS.length - 1 && (
                        <div className="relative w-8 sm:w-16 md:w-24 mx-1 sm:mx-2 mt-[-18px]">
                          {/* Background track */}
                          <div className="absolute inset-0 h-[2px] top-1/2 -translate-y-1/2 bg-border/30 rounded-full" />
                          {/* Gold progress */}
                          <motion.div
                            className="absolute top-1/2 -translate-y-1/2 left-0 h-[2px] bg-gold rounded-full"
                            initial={false}
                            animate={{
                              width:
                                idx < currentStep
                                  ? '100%'
                                  : idx === currentStep
                                    ? '50%'
                                    : '0%',
                            }}
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Honeypot (hidden) */}
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <input type="text" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
              </div>

              {/* Form */}
          <RevealOnScroll delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="glass-card border border-border/50 rounded-xl p-6 sm:p-8 min-h-[380px] relative overflow-hidden bg-[#100f0d] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a]">
                  <AnimatePresence mode="wait" custom={direction}>
                    {/* Step 1: Identity */}
                    {currentStep === 0 && (
                      <motion.div
                        key="step1"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-5"
                      >
                        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                          Étape 1 — Identité
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {renderField('firstName', 'Prénom', 'text', 'Votre prénom')}
                          {renderField('lastName', 'Nom', 'text', 'Votre nom')}
                        </div>
                        {renderField('email', 'Email', 'email', 'votre@email.com')}
                        {renderField('phone', 'Téléphone', 'tel', '+33...', false)}
                        {renderField('country', 'Pays de résidence', 'text', 'France')}
                      </motion.div>
                    )}

                    {/* Step 2: Business Profile */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step2"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-5"
                      >
                        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                          Étape 2 — Profil entrepreneurial
                        </p>
                        {renderField(
                          'currentStatus',
                          'Statut actuel',
                          'text',
                          '',
                          true,
                          'select',
                          CURRENT_STATUS_OPTIONS
                        )}
                        {renderField(
                          'businessActivity',
                          'Description de votre activité',
                          'text',
                          'Décrivez brièvement votre activité et votre secteur...',
                          true,
                          'textarea'
                        )}
                        {renderField(
                          'revenueRange',
                          "Chiffre d'affaires annuel",
                          'text',
                          '',
                          true,
                          'select',
                          REVENUE_RANGE_OPTIONS
                        )}
                        {renderField(
                          'countriesOfOperation',
                          "Pays d'opération",
                          'text',
                          'France, Luxembourg, Dubaï...',
                          false
                        )}
                      </motion.div>
                    )}

                    {/* Step 3: Objectives */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step3"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-5"
                      >
                        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                          Étape 3 — Objectifs
                        </p>
                        <div>
                          <Label className="text-sm text-foreground/80 font-light">
                            Vos objectifs <span className="text-gold ml-1">*</span>
                          </Label>
                          <p className="text-xs text-muted-foreground font-light mt-1 mb-3">
                            Sélectionnez un ou plusieurs objectifs
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {OBJECTIVES_OPTIONS.map((obj) => {
                              const isSelected = watchedObjectives.includes(obj);
                              return (
                                <button
                                  key={obj}
                                  type="button"
                                  onClick={() => toggleObjective(obj)}
                                  className={`flex items-center gap-3 px-4 py-3 rounded-sm border text-left text-sm font-light transition-all duration-200 ${
                                    isSelected
                                      ? 'border-gold/40 bg-gold-muted/30 text-foreground'
                                      : 'border-border/40 bg-card text-muted-foreground hover:border-border hover:bg-secondary/30'
                                  }`}
                                >
                                  <div
                                    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                                      isSelected
                                        ? 'bg-gold border-gold'
                                        : 'border-border'
                                    }`}
                                  >
                                    {isSelected && (
                                      <svg
                                        className="w-3 h-3 text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={3}
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </div>
                                  {obj}
                                </button>
                              );
                            })}
                          </div>
                          {errors.objectives && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-xs text-destructive font-light mt-2"
                            >
                              {errors.objectives.message}
                            </motion.p>
                          )}
                        </div>
                        {renderField(
                          'timeline',
                          'Délai souhaité',
                          'text',
                          '',
                          true,
                          'select',
                          TIMELINE_OPTIONS
                        )}
                      </motion.div>
                    )}

                    {/* Step 4: Message */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step4"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="space-y-5"
                      >
                        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">
                          Étape 4 — Message
                        </p>
                        {renderField(
                          'budgetRange',
                          'Budget estimé',
                          'text',
                          '',
                          false,
                          'select',
                          BUDGET_OPTIONS
                        )}
                        {renderField(
                          'message',
                          'Message complémentaire',
                          'text',
                          'Décrivez votre situation, vos enjeux ou posez vos questions...',
                          false,
                          'textarea'
                        )}

                        {/* Consent */}
                        <div className="space-y-2 pt-2">
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="consent"
                              checked={!!watchedConsent}
                              onCheckedChange={(checked) => {
                                setValue('consent', (checked === true) as unknown as true, {
                                  shouldValidate: true,
                                });
                              }}
                              className="mt-0.5 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                            />
                            <Label
                              htmlFor="consent"
                              className="text-xs text-muted-foreground font-light leading-relaxed cursor-pointer"
                            >
                              J&apos;accepte que mes données soient traitées dans le cadre de ma demande de
                              contact, conformément à la{' '}
                              <a
                                href="#politique-confidentialite"
                                className="text-gold hover:text-gold-light underline underline-offset-2"
                              >
                                politique de confidentialité
                              </a>
                              . <span className="text-gold">*</span>
                            </Label>
                          </div>
                          {errors.consent && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-xs text-destructive font-light ml-7"
                            >
                              {errors.consent.message}
                            </motion.p>
                          )}
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-sweep btn-ripple btn-gold-glow bg-charcoal hover:bg-graphite text-white h-12 rounded-sm text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Envoi en cours...
                              </span>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                Envoyer ma demande d&apos;audit
                              </>
                            )}
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Navigation buttons */}
                <div className="flex items-center justify-between mt-6">
                  {currentStep > 0 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={goPrev}
                      className="text-muted-foreground hover:text-foreground font-light gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Précédent
                    </Button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 3 && (
                    <Button
                      type="button"
                      onClick={goNext}
                      className="bg-charcoal hover:bg-graphite text-white gap-2 rounded-sm text-sm font-medium transition-all duration-300"
                    >
                      Suivant
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {/* Privacy note */}
                <div className="flex items-center justify-center gap-2 mt-6 text-muted-foreground/60">
                  <Shield className="w-3.5 h-3.5" />
                  <p className="text-xs font-light">
                    Vos données sont traitées conformément à notre politique de confidentialité.
                  </p>
                </div>
              </form>
          </RevealOnScroll>
            </div>

            {/* ===== RIGHT SIDEBAR: Contact info cards + decorative element ===== */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Contact Info Cards */}
              <RevealOnScroll delay={0.2}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={stagger}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-8"
                >
                  {CONTACT_INFO.map((info, i) => {
                    const Icon = info.icon;
                    return (
                      <motion.div
                        key={info.title}
                        variants={fadeUp}
                        custom={i}
                        className="glass-card card-hover-lift card-luxury group rounded-xl p-5 bg-[#100f0d] border-t-[#d4ad5a] border-r-[#d4ad5a] border-b-[#d4ad5a] border-l-[#d4ad5a]"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/[0.08] transition-all duration-300 group-hover:bg-gold/15">
                            <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-foreground mb-1">
                              {info.title}
                            </h4>
                            {'href' in info && info.href ? (
                              <a
                                href={info.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-gold font-medium hover:text-gold-light transition-colors duration-200"
                              >
                                <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                                {info.details[0]}
                              </a>
                            ) : (
                              info.details.map((detail) => (
                                <p key={detail} className="text-xs text-muted-foreground font-light leading-relaxed">
                                  {detail}
                                </p>
                              ))
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </RevealOnScroll>

              {/* Decorative map placeholder */}
              <RevealOnScroll delay={0.3}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="card-luxury rounded-xl overflow-hidden border border-border/40"
                >
                  {/* Map placeholder */}
                  <div className="relative bg-gradient-to-br from-charcoal via-graphite to-charcoal h-[180px] overflow-hidden">
                    {/* Stylized map grid lines */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-[0.12]"
                      viewBox="0 0 300 180"
                      fill="none"
                    >
                      {/* Grid */}
                      {Array.from({ length: 10 }).map((_, i) => (
                        <line key={`h-${i}`} x1="0" y1={i * 20} x2="300" y2={i * 20} stroke="#D6B76A" strokeWidth="0.5" />
                      ))}
                      {Array.from({ length: 16 }).map((_, i) => (
                        <line key={`v-${i}`} x1={i * 20} y1="0" x2={i * 20} y2="180" stroke="#D6B76A" strokeWidth="0.5" />
                      ))}
                      {/* Roads */}
                      <path d="M 40 180 Q 80 100 150 90 T 280 40" stroke="#D6B76A" strokeWidth="1.5" fill="none" />
                      <path d="M 0 120 Q 100 110 160 130 T 300 100" stroke="#D6B76A" strokeWidth="1" fill="none" opacity="0.5" />
                      {/* Location pin */}
                      <circle cx="150" cy="88" r="6" fill="#B5892E" opacity="0.3" />
                      <circle cx="150" cy="88" r="3" fill="#B5892E" />
                    </svg>

                    {/* Map pin overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/30 flex items-center justify-center mx-auto mb-3">
                          <MapPin className="w-5 h-5 text-gold" />
                        </div>
                        <p className="text-white/80 text-sm font-medium">Londres & Nice</p>
                        <p className="text-white/40 text-xs font-light mt-1">France &amp; International</p>
                      </div>
                    </div>
                  </div>

                  {/* International reach */}
                  <div className="p-5 bg-card">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe className="w-4 h-4 text-gold" />
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                        Présence internationale
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['France', 'Luxembourg', 'Dubaï', 'Suisse', 'Royaume-Uni', 'Monaco'].map((country) => (
                        <span
                          key={country}
                          className="tag-luxury text-xs"
                        >
                          {country}
                        </span>
                      ))}
                      <span className="tag-luxury text-xs opacity-60">
                        +6 autres
                      </span>
                    </div>
                  </div>
                </motion.div>
              </RevealOnScroll>

              {/* Confidentiality notice */}
              <RevealOnScroll delay={0.4}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-center"
                >
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">
                    Confidentiel
                  </p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Vos informations sont protégées et ne seront jamais partagées avec des tiers.
                  </p>
                </motion.div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
