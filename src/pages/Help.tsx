import {
  ArrowLeft,
  BookOpen,
  Clock,
  Code2,
  Cpu,
  GitBranch,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Footer } from '../components/Footer';

export const Help = () => {
  const { t } = useTranslation();

  const roadmapItems = [
    {
      title: t('help.roadmap.item1.title'),
      description: t('help.roadmap.item1.desc'),
      status: t('help.roadmap.status.planned'),
      icon: <Sparkles size={18} />,
    },
    {
      title: t('help.roadmap.item3.title'),
      description: t('help.roadmap.item3.desc'),
      status: t('help.roadmap.status.planned'),
      icon: <GitBranch size={18} />,
    },
    {
      title: t('help.roadmap.item4.title'),
      description: t('help.roadmap.item4.desc'),
      status: t('help.roadmap.status.concept'),
      icon: <Cpu size={18} />,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-16">
      {/* Header */}
      <header className="flex flex-col gap-4 text-center md:text-left">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-semibold tracking-tighter uppercase lg:text-6xl">
            {t('help.title_primary')}{' '}
            <span className="text-primary">{t('help.title_highlight')}</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-xl">
            {t('help.subtitle')}
          </p>
        </div>
        <Link
          to="/"
          className="flex w-fit items-center gap-2 rounded-md border border-border-default px-4 py-2 text-sm transition-all hover:bg-bg-surface text-text-primary active:scale-95 mx-auto md:mx-0"
        >
          <ArrowLeft size={16} />
          {t('help.back_to_solver')}
        </Link>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Column: Quick Start */}
        <div className="lg:col-span-2 flex flex-col gap-16">
          <section className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
              <Clock className="text-primary" size={24} />
              {t('help.guide_title')}
            </h2>
            <div className="flex flex-col gap-8 bg-white rounded-2xl p-8 border border-border-default/50 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black text-white font-bold text-lg shadow-lg">
                  1
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-bold uppercase text-base tracking-tight text-text-primary">
                    {t('help.step1.title')}
                  </h4>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    <Trans
                      i18nKey="help.step1.desc"
                      components={[
                        <span className="font-bold text-black font-mono bg-bg-surface px-2 py-0.5 rounded border border-border-default/50 text-[11px]" />,
                      ]}
                    />
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white font-bold text-lg shadow-lg shadow-primary/20">
                  2
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-bold uppercase text-base tracking-tight text-text-primary">
                    {t('help.step2.title')}
                  </h4>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    <Trans
                      i18nKey="help.step2.desc"
                      components={[
                        <span className="font-bold text-primary font-mono bg-primary/5 px-2 py-0.5 rounded border border-primary/20 text-[11px]" />,
                      ]}
                    />
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-default bg-bg-surface text-black font-bold text-lg shadow-sm">
                  3
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-bold uppercase text-base tracking-tight text-text-primary">
                    {t('help.step3.title')}
                  </h4>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {t('help.step3.desc')}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Roadmap Section */}
          <section className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
                <Code2 className="text-primary" size={24} />
                {t('help.roadmap.title')}
              </h2>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-widest pl-9">
                {t('help.roadmap.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roadmapItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-4 p-6 rounded-2xl border border-border-default bg-white transition-all hover:border-primary/40 hover:shadow-lg group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-bg-surface text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <span
                      className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${
                        item.status === t('help.roadmap.status.dev')
                          ? 'bg-success/10 text-success'
                          : item.status === t('help.roadmap.status.planned')
                            ? 'bg-primary/10 text-primary'
                            : 'bg-text-secondary/10 text-text-secondary'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-sm uppercase tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-text-secondary leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Mini Theory / Links */}
        <aside className="flex flex-col gap-8 sticky top-12">
          {/* Theory Card */}
          <div className="flex flex-col gap-6 rounded-2xl bg-bg-sidebar border border-border-default p-8 shadow-sm">
            <div className="flex flex-col gap-2">
              <div className="p-3 w-fit rounded-xl bg-white border border-border-default shadow-sm text-primary">
                <BookOpen size={24} />
              </div>
              <h3 className="font-bold uppercase text-base mt-4 tracking-tight">
                {t('help.theory_card.title')}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed font-medium">
                {t('help.theory_card.desc')}
              </p>
            </div>
            <Link
              to="/theory"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-black py-4 text-[11px] font-bold text-white uppercase tracking-widest transition-all hover:bg-primary active:scale-[0.98] shadow-lg shadow-black/10"
            >
              {t('help.theory_card.button')}
            </Link>
          </div>

          {/* Support Card */}
          <div className="rounded-2xl border border-border-default p-6 bg-white flex flex-col gap-4">
            <div className="flex items-center gap-2 text-text-secondary">
              <MessageSquare size={16} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">
                {t('help.support.status')}
              </h4>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {t('help.support.desc')}
            </p>
            <div className="flex gap-4 border-t border-border-default/50 pt-4">
              {import.meta.env.VITE_GITHUB_URL && (
                <a href={`${import.meta.env.VITE_GITHUB_URL}/issues`} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline transition-all">
                  {t('help.support.report')}
                </a>
              )}
              {import.meta.env.VITE_DEVLOG_URL && (
                <a href={import.meta.env.VITE_DEVLOG_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:underline transition-all">
                  {t('help.support.log')}
                </a>
              )}
            </div>
          </div>

          {/* Version Footer */}
          <div className="p-6 rounded-2xl border border-dashed border-border-default flex flex-col gap-4 bg-bg-surface/30">
            <h4 className="text-[9px] font-bold uppercase tracking-widest text-text-secondary">
              {t('help.version.title')}
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-text-primary">
                v1.2.0-STABLE
              </span>
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              </div>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
};
