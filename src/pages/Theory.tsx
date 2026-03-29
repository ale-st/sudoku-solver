import { ArrowLeft, RefreshCw, Share2, Zap } from 'lucide-react';

import { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { SudokuGraph } from '../components/SudokuGraph';

export const InteractiveGraph = () => {
  const { t } = useTranslation();
  // Lazy initialize to avoid allocating new Array(81) on every single render
  const [board] = useState<number[]>(() => new Array(81).fill(0));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [graphKey, setGraphKey] = useState(0);
  const [hoverNodes, setHoverNodes] = useState(false);
  const [hoverEdges, setHoverEdges] = useState(false);

  return (
    <div className="rounded-3xl border border-border-default bg-white p-8 shadow-xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex flex-col">
            <div className="w-fit border-b-2 border-primary">
              <h3 className="text-sm font-black uppercase tracking-widest py-1 pr-4">
                {t('theory.graph.title')}
              </h3>
            </div>
            <span className="text-[10px] text-text-secondary mt-2 font-bold">
              {t('theory.graph.subtitle')}
            </span>
          </div>
          <button
            onClick={() => setGraphKey((prev) => prev + 1)}
            className="flex w-fit shrink-0 items-center gap-2 text-[10px] font-bold uppercase bg-bg-surface hover:bg-border-default px-3 py-1.5 rounded-lg border border-border-default transition-all"
          >
            <RefreshCw size={12} className="text-primary" />
            {t('theory.graph.replay')}
          </button>
        </div>

        <div className="bg-bg-surface rounded-2xl border border-border-default/50 p-4 shadow-inner">
          <SudokuGraph
            key={graphKey}
            board={board}
            initialIndices={new Set()}
            selectedIndex={selectedIndex}
            backtrackingIndex={null}
            invalidIndices={new Set()}
            highlightAllNodes={hoverNodes}
            highlightAllEdges={hoverEdges}
            onCellClick={(i) =>
              setSelectedIndex(i === selectedIndex ? null : i)
            }
          />
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-xs text-text-secondary leading-relaxed italic text-center px-4">
            {t('theory.graph.hint')}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div
              className="flex flex-col items-center justify-center rounded-xl bg-bg-surface border border-border-default py-3 cursor-pointer transition-all hover:border-primary/50 group"
              onMouseEnter={() => setHoverNodes(true)}
              onMouseLeave={() => setHoverNodes(false)}
            >
              <span className="text-2xl font-black text-text-primary leading-none group-hover:text-primary transition-colors">
                81
              </span>
              <span className="text-[10px] uppercase font-bold text-text-secondary mt-1">
                {t('theory.graph.nodes')}
              </span>
            </div>
            <div
              className="flex flex-col items-center justify-center rounded-xl bg-bg-surface border border-border-default py-3 cursor-pointer transition-all hover:border-primary/50 group"
              onMouseEnter={() => setHoverEdges(true)}
              onMouseLeave={() => setHoverEdges(false)}
            >
              <span className="text-2xl font-black text-text-primary leading-none group-hover:text-primary transition-colors">
                810
              </span>
              <span className="text-[10px] uppercase font-bold text-text-secondary mt-1">
                {t('theory.graph.edges')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Theory = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-16">
      {/* Header */}
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-xs">
            <Zap size={14} />
            {t('theory.doc_badge')}
          </div>
          <h1 className="text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-none">
            {t('theory.title_primary')}{' '}
            <span className="text-primary">{t('theory.title_highlight')}</span>
          </h1>
          <p className="text-base text-text-secondary max-w-2xl mt-2 font-medium">
            {t('theory.subtitle')}
          </p>
        </div>
        <Link
          to="/"
          className="flex w-fit items-center gap-2 rounded-lg border border-border-default px-6 py-2.5 text-sm transition-all hover:bg-bg-surface hover:border-primary text-text-primary shadow-sm"
        >
          <ArrowLeft size={16} />
          {t('theory.back_to_home')}
        </Link>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Theoretical Pillars */}
        <div className="lg:col-span-7 flex flex-col gap-16">
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm">
                01
              </span>
              {t('theory.pillar1.title')}
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                <Trans
                  i18nKey="theory.pillar1.p1"
                  components={[<strong className="text-text-primary" />]}
                />
              </p>
              <p>
                <Trans
                  i18nKey="theory.pillar1.p2"
                  components={[<strong className="text-text-primary" />]}
                />
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="rounded-xl border border-border-default p-5 bg-bg-surface/30 backdrop-blur-sm">
                <h4 className="text-xs font-bold uppercase text-primary tracking-widest mb-1">
                  {t('theory.pillar1.complexity')}
                </h4>
                <p className="text-sm font-medium text-text-primary">
                  {t('theory.pillar1.search_space')}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  {t('theory.pillar1.complexity_desc')}
                </p>
              </div>
              <div className="rounded-xl border border-border-default p-5 bg-bg-surface/30 backdrop-blur-sm">
                <h4 className="text-xs font-bold uppercase text-primary tracking-widest mb-1">
                  {t('theory.pillar1.constraints')}
                </h4>
                <p className="text-sm font-medium text-text-primary">
                  {t('theory.pillar1.binary_edges')}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  {t('theory.pillar1.constraints_desc')}
                </p>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm">
                02
              </span>
              {t('theory.pillar2.title')}
            </h2>

            <div className="flex flex-col gap-6">
              <div className="group relative rounded-2xl border border-border-default bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                <div className="flex items-start gap-5">
                  <div className="p-3 rounded-xl bg-bg-sidebar text-white group-hover:bg-primary transition-colors">
                    <Share2 size={24} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-lg uppercase tracking-tight">
                      {t('theory.pillar2.mrv_title')}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      <Trans
                        i18nKey="theory.pillar2.mrv_desc"
                        components={[<strong className="text-text-primary" />]}
                      />
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative rounded-2xl border border-border-default bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                <div className="flex items-start gap-5">
                  <div className="p-3 rounded-xl bg-bg-sidebar text-white group-hover:bg-primary transition-colors">
                    <Zap size={24} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-lg uppercase tracking-tight">
                      {t('theory.pillar2.fc_title')}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {t('theory.pillar2.fc_desc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-6 p-8 rounded-3xl bg-primary/5 border border-primary/10">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">
              {t('theory.backtracking.title')}
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              {t('theory.backtracking.desc')}
            </p>
          </section>
        </div>

        {/* Right Column: Visualization & Graph View */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-8 sticky top-12 h-fit mt-12 lg:mt-0">
          <InteractiveGraph />

          <div className="rounded-2xl bg-primary/20 p-1 border border-primary/30">
            <div className="rounded-[calc(1rem-4px)] bg-white p-6 flex flex-col gap-2 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                {t('theory.formula.title')}
              </p>
              <p className="text-lg font-mono font-bold text-text-primary tracking-tight">
                V = &#123;c₁, c₂, ..., c₈₁&#125;
              </p>
              <p className="text-xs text-text-secondary font-medium">
                {t('theory.formula.desc')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
