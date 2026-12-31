'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FaBuilding,
  FaGasPump,
  FaShieldAlt,
  FaChartLine,
  FaCreditCard,
  FaCheckCircle,
  FaPills,
  FaArrowRight,
  FaBalanceScale,
  FaPlay,
} from 'react-icons/fa';
import { useLocaleContext } from '@/contexts/LocaleContext';
import { useTranslations } from '@/app/_hooks/useTranslations';
import { PageHero } from '@/app/_components/PageHero';
import { fadeInUp, scaleIn, stagger } from '@/app/_lib/motionPresets';

const projectIcons = [
  FaPills,
  FaBuilding,
  FaGasPump,
  FaShieldAlt,
  FaChartLine,
  FaCreditCard,
];

const gradientColors = [
  'from-violet-500 via-indigo-500 to-blue-500',
  'from-orange-500 via-amber-500 to-yellow-500',
  'from-rose-500 via-pink-500 to-red-500',
  'from-blue-500 via-indigo-500 to-violet-500',
  'from-emerald-500 via-teal-500 to-cyan-500',
  'from-green-500 via-emerald-500 to-teal-500',
];

export default function ProjectsContent() {
  const { locale } = useLocaleContext();
  const t = useTranslations('projects');
  const projects = t.raw('projects') as Array<{
    title: string;
    client: string;
    description: string;
    details: string;
    technologies: string;
    image?: string;
  }>;

  const ohunFeatured = t.raw('ohunFeatured') as
    | {
        badge: string;
        status: string;
        title: string;
        subtitle: string;
        description: string;
        highlights: string[];
        primaryCta: string;
        secondaryCta: string;
      }
    | undefined;

  return (
    <div className="theme-page dark-surface min-h-screen">
      <PageHero title={t('title')} description={t('description')} eyebrow={t('eyebrow')} />

      <section className="theme-section theme-section-features py-16 md:py-24">
        {ohunFeatured && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="container mx-auto mb-12 px-4"
          >
            <article className="relative overflow-hidden rounded-3xl border border-[#1F4E46]/25 bg-[#F8F7F4] text-[#1C1E1D] shadow-lg dark:border-[#6FA99E]/30 dark:bg-[#151918] dark:text-[#F1F3F2]">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1F4E46]/10 blur-3xl dark:bg-[#6FA99E]/15"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#9A7B4F]/15 blur-3xl dark:bg-[#C4A574]/15"
                aria-hidden
              />

              <div className="relative grid gap-8 p-8 md:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#1F4E46] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white dark:bg-[#6FA99E] dark:text-[#0E1110]">
                      <FaBalanceScale className="h-3.5 w-3.5" aria-hidden />
                      {ohunFeatured.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9A7B4F]/40 bg-[#9A7B4F]/10 px-3 py-1 text-xs font-semibold text-[#7A5E35] dark:border-[#C4A574]/40 dark:bg-[#C4A574]/15 dark:text-[#E2C89D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B4F] dark:bg-[#C4A574]" />
                      {ohunFeatured.status}
                    </span>
                  </div>

                  <h2 className="font-display text-4xl font-semibold tracking-tight text-[#1F4E46] dark:text-[#F1F3F2] md:text-5xl">
                    {ohunFeatured.title}
                  </h2>
                  <p className="mt-2 font-display text-xl italic text-[#7A5E35] dark:text-[#C4A574]">
                    {ohunFeatured.subtitle}
                  </p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-[#4A5250] dark:text-[#B9C2BF]">
                    {ohunFeatured.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${locale}/ohun/`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1F4E46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173B35] dark:bg-[#6FA99E] dark:text-[#0E1110] dark:hover:bg-[#82B9AF]"
                    >
                      {ohunFeatured.primaryCta}
                      <FaArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    <Link
                      href={`/${locale}/ohun/demo/`}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1F4E46]/30 bg-white px-6 py-3 text-sm font-semibold text-[#1F4E46] transition hover:bg-[#EFECE6] dark:border-[#6FA99E]/40 dark:bg-[#0E1110] dark:text-[#9FD0C6] dark:hover:bg-[#1C2220]"
                    >
                      <FaPlay className="h-3 w-3" aria-hidden />
                      {ohunFeatured.secondaryCta}
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[#E5E0D6] bg-white/90 p-6 shadow-sm dark:border-[#2A312F] dark:bg-[#0E1110]/80">
                    <ul className="space-y-3.5">
                      {ohunFeatured.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-[#2F3634] dark:text-[#D7DFDC]">
                          <FaCheckCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E46] dark:text-[#6FA99E]"
                            aria-hidden
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </motion.div>
        )}

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="container mx-auto grid gap-8 px-4 lg:grid-cols-2"
        >
          {projects.map((project, index) => {
            const Icon = projectIcons[index] ?? FaBuilding;
            const gradient = gradientColors[index] ?? gradientColors[0];

            return (
              <motion.article
                key={index}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                className="theme-card group overflow-hidden rounded-3xl transition-shadow hover:shadow-glow"
              >
                <div className="relative h-64 overflow-hidden bg-[var(--surface-muted)]">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-30 dark:opacity-40`}
                      />
                    </>
                  ) : (
                    <>
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="text-8xl text-white/60" />
                      </div>
                    </>
                  )}
                </div>

                <div className="p-8">
                  <div
                    className={`mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${gradient} px-4 py-1.5 text-sm font-semibold text-white shadow-md`}
                  >
                    <Icon className="text-sm" />
                    {project.client}
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-theme transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mb-4 leading-relaxed text-theme-muted">
                    {project.description}
                  </p>
                  <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                    <p className="text-sm leading-relaxed text-theme-muted">
                      {project.details}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.split(' • ').map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-medium text-theme transition-colors hover:border-[var(--border-strong)]"
                      >
                        <FaCheckCircle className="text-accent" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="container mx-auto mt-16 px-4"
        >
          <div className="dark-surface theme-section-cta mx-auto max-w-2xl rounded-2xl p-8 text-center">
            <h3 className="mb-3 text-2xl font-bold text-white dark:text-theme">{t('cta.title')}</h3>
            <p className="mb-6 text-emerald-50 dark:text-theme-muted">{t('cta.description')}</p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-8 py-3 font-semibold text-white transition hover:opacity-90 dark:text-zinc-950"
            >
              {t('cta.button')}
              <FaArrowRight />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
