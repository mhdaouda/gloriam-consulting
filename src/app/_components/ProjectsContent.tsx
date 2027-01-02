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
            <article className="relative overflow-hidden rounded-[2px] border border-[#B8AA92] bg-[#F3EEE4] p-1.5 text-[#1E1B16] shadow-[5px_5px_0_0_rgba(29,74,62,0.12)] dark:border-[#444E46] dark:bg-[#151916] dark:text-[#ECE6DA]">
              <div className="pointer-events-none absolute inset-2 border border-[#D8CEBC] dark:border-[#2B322C]" aria-hidden />

              <div className="relative grid gap-8 p-8 md:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="mb-5 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#1D4A3E] bg-[#1D4A3E] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]">
                      <FaBalanceScale className="h-3 w-3" aria-hidden />
                      {ohunFeatured.badge}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#8B663C]/50 bg-transparent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8B663C] dark:border-[#CFA978]/40 dark:text-[#CFA978]">
                      {ohunFeatured.status}
                    </span>
                  </div>

                  <h2 className="font-display text-5xl font-semibold leading-none tracking-tight text-[#1D4A3E] dark:text-[#ECE6DA] md:text-6xl">
                    {ohunFeatured.title}
                  </h2>
                  <p className="mt-3 font-display text-xl italic text-[#8B663C] dark:text-[#CFA978] md:text-2xl">
                    {ohunFeatured.subtitle}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4F4A40] dark:text-[#B9B1A2] md:text-base">
                    {ohunFeatured.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${locale}/ohun/`}
                      className="inline-flex items-center gap-2 rounded-[2px] border border-[#1D4A3E] bg-[#1D4A3E] px-6 py-3 text-sm font-semibold text-[#FAF7F0] transition hover:bg-[#15382F] dark:border-[#8FC2B2] dark:bg-[#8FC2B2] dark:text-[#0E1613]"
                    >
                      {ohunFeatured.primaryCta}
                      <FaArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    <Link
                      href={`/${locale}/ohun/demo/`}
                      className="inline-flex items-center gap-2 rounded-[2px] border border-[#B8AA92] bg-[#FAF7F0] px-6 py-3 text-sm font-semibold text-[#1E1B16] transition hover:border-[#1D4A3E] dark:border-[#444E46] dark:bg-[#1A1E1B] dark:text-[#ECE6DA]"
                    >
                      <FaPlay className="h-3 w-3" aria-hidden />
                      {ohunFeatured.secondaryCta}
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="border border-[#B8AA92] bg-[#FAF7F0] p-6 dark:border-[#444E46] dark:bg-[#1A1E1B]">
                    <ul className="divide-y divide-dashed divide-[#D8CEBC] dark:divide-[#2B322C]">
                      {ohunFeatured.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-baseline gap-3 py-3 text-sm first:pt-0 last:pb-0 text-[#2F3634] dark:text-[#D7DFDC]">
                          <span className="font-display text-lg font-semibold italic text-[#8B663C]">
                            {['I', 'II', 'III', 'IV'][idx] ?? idx + 1}.
                          </span>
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
