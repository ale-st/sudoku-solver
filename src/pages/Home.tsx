import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { BookOpen, TrendingUp, X, Zap } from "lucide-react";
import { useSudokuContext } from "../context/SudokuContext";
import {SudokuGraph} from "../components/SudokuGraph";
import { SudokuGrid } from "../components/SudokuGrid";

import { useKeyboardInput } from "../hooks/useKeyboardInput";
import { useTutorial } from "../hooks/useTutorial";
import { useEffect } from "react";
import { TutorialModal } from "../components/TutuorialModal";
import { Footer } from "../components/Footer";

interface ActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  tooltip: string;
}

const ActionButton = ({
  children,
  onClick,
  disabled = false,
  className = "",
  tooltip,
}: ActionButtonProps) => (
  <div className="group relative flex flex-1 lg:flex-none">
    {tooltip && !disabled && (
      <div className="pointer-events-none absolute -top-10 left-1/2 z-20 w-max -translate-x-1/2 scale-95 rounded-lg bg-text-primary p-2 text-center text-[10px] font-bold uppercase text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-[-4px] group-hover:scale-100 group-hover:opacity-100">
        {tooltip}
        <div className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-text-primary" />
      </div>
    )}
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full ${className}`}
    >
      {children}
    </button>
  </div>
);

export const Home = () => {
  const { t } = useTranslation();
  const {
    board,
    initialIndices,
    selectedIndex,
    invalidIndices,
    backtrackingIndex,
    logs,
    isSolving,
    options,
    setSelectedIndex,
    setCellValue,
    loadPuzzle,
    generateGame,
    solveBoard,
    stopSolver,
    setOptions,
  } = useSudokuContext();

  const { showTutorial, closeTutorial } = useTutorial();
  useKeyboardInput({
    selectedIndex,
    isSolving,
    setCellValue,
    setSelectedIndex,
  });

  useEffect(() => {
    const el = document.getElementById("log-container");
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

 return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-16">
      {showTutorial && <TutorialModal onClose={closeTutorial} />}
      {/* Header */}
      <header className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3">
          <h1 className="text-5xl font-bold tracking-tighter lg:text-6xl uppercase">
            {t('home.title_primary')}{' '}
            <span className="text-primary">{t('home.title_highlight')}</span>
          </h1>
          <p className="text-sm text-text-secondary font-medium">
            {t('home.subtitle')}
          </p>
        </div>
        <Link
          to="/theory"
          className="flex items-center gap-2 rounded-lg border border-border-default px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-bg-surface"
        >
          <BookOpen size={14} />
          {t('home.how_it_works')}
        </Link>
      </header>

      {/* Main Grid Area */}
      <div className="flex flex-col justify-center gap-10 lg:flex-row lg:gap-16">
        {/* Controls Panel */}
        <aside className="w-full shrink-0 lg:w-72 lg:border-r lg:border-border-default lg:pr-8">
          <div className="flex flex-col gap-10">
            {/* Status Section */}
            <div className="flex flex-col gap-4">
              <h2 className="font-mono text-[10px] font-semibold tracking-widest text-text-secondary uppercase">
                {t('home.sections.status')}
              </h2>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">
                    {t('home.info.grid_info')}
                  </span>
                  <div className="group relative">
                    {!isSolving && (
                      <div className="pointer-events-none absolute -top-10 left-1/2 z-20 w-max -translate-x-1/2 scale-95 rounded-lg bg-text-primary p-2 text-center text-[10px] font-bold uppercase text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-[-4px] group-hover:scale-100 group-hover:opacity-100">
                        {t('home.tooltips.view_toggle')}
                        <div className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-text-primary" />
                      </div>
                    )}
                    <button
                      onClick={() =>
                        setOptions({ showGraphView: !options.showGraphView })
                      }
                      disabled={isSolving}
                      className={`rounded-full px-2 py-1 text-[8px] font-black uppercase tracking-widest transition-all ${
                        isSolving ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-80 active:scale-[0.98]'
                      } ${
                        options.showGraphView
                          ? 'bg-primary text-white shadow-lg shadow-primary/20'
                          : 'bg-bg-surface text-text-secondary border border-border-default'
                      }`}
                    >
                      {options.showGraphView ? 'Graph View' : 'Grid View'}
                    </button>
                  </div>
                </div>
                <p className="text-xs text-text-secondary leading-normal">
                  {t('home.info.grid_desc')}
                </p>
              </div>
            </div>

            {/* Actions Section */}
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-[10px] font-semibold tracking-widest text-text-secondary uppercase">
                {t('home.sections.actions')}
              </h2>

              <div className="relative flex flex-row flex-wrap gap-3 lg:flex-col">
                <ActionButton
                  onClick={() => generateGame(options.difficulty)}
                  disabled={isSolving}
                  tooltip={t('home.tooltips.generate')}
                  className="flex items-center justify-center gap-2 rounded-md bg-black py-3 text-xs font-semibold text-text-on-dark transition-all hover:opacity-80 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Zap size={14} />
                  {t('home.actions.generate')}
                </ActionButton>

                {isSolving ? (
                  <ActionButton
                    onClick={stopSolver}
                    tooltip={t('home.tooltips.cancel')}
                    className="flex items-center justify-center gap-2 rounded-md bg-error py-3 text-xs font-semibold text-text-on-dark transition-all hover:opacity-80 active:scale-[0.98]"
                  >
                    <X size={14} />
                    {t('home.actions.cancel')}
                  </ActionButton>
                ) : (
                  <ActionButton
                    onClick={solveBoard}
                    tooltip={t('home.tooltips.solve')}
                    className="flex items-center justify-center gap-2 rounded-md bg-primary py-3 text-xs font-semibold text-text-on-dark transition-all hover:opacity-80 active:scale-[0.98]"
                  >
                    <TrendingUp size={14} />
                    {t('home.actions.solve')}
                  </ActionButton>
                )}

                <ActionButton
                  onClick={() => loadPuzzle('.'.repeat(81))}
                  disabled={isSolving}
                  tooltip={t('home.tooltips.clear')}
                  className="flex items-center justify-center gap-2 rounded-md border border-border-default py-3 text-xs font-semibold text-text-primary transition-all hover:bg-bg-surface hover:opacity-80 active:scale-[0.98] disabled:opacity-50"
                >
                  {t('home.actions.clear')}
                </ActionButton>
              </div>
            </div>

            {/* Info Card */}
            <div className="rounded-xl bg-bg-surface p-6 flex flex-col gap-3 border border-border-default/50">
              <h3 className="text-sm font-semibold">
                {t('home.sections.backtracking')}
              </h3>
              <p className="text-xs text-text-secondary leading-normal">
                {t('home.info.backtracking_desc')}
              </p>
            </div>
          </div>
        </aside>

        {/* Grid Container */}
        <div className="flex flex-1 flex-col items-center justify-center gap-6">
          <div className="w-full max-w-[600px]">
            {options.showGraphView ? (
              <SudokuGraph
                board={board}
                initialIndices={initialIndices}
                selectedIndex={selectedIndex}
                backtrackingIndex={backtrackingIndex}
                invalidIndices={invalidIndices}
                onCellClick={setSelectedIndex}
              />
            ) : (
              <SudokuGrid
                board={board}
                initialIndices={initialIndices}
                selectedIndex={selectedIndex}
                backtrackingIndex={backtrackingIndex}
                invalidIndices={invalidIndices}
                onCellClick={setSelectedIndex}
              />
            )}
          </div>
        </div>

        {/* Log Panel */}
        <aside className="w-full shrink-0 border-t border-border-default pt-8 lg:w-72 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h2 className="text-lg font-semibold uppercase tracking-wider text-text-secondary">
            {t('home.info.process_log')}
          </h2>
          <div
            id="log-container"
            className="mt-6 flex max-h-[400px] flex-col gap-2 overflow-y-auto font-mono text-[10px] leading-tight scroll-smooth pr-2"
          >
            {logs.length === 0 && (
              <div className="text-text-secondary italic">
                {t('home.info.awaiting')}
              </div>
            )}
            {logs.map((log, i) => {
              const type = log.startsWith('[SYSTEM]')
                ? 'text-success'
                : log.includes('backtracking')
                  ? 'text-error'
                  : 'text-text-secondary';
              return (
                <div key={i} className={type}>
                  {log}
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Dynamic Status Bar (Contextual) */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-8 border-t border-border-default/50 pt-8 text-[10px] text-text-secondary">
        <div className="flex items-center gap-3">
          <span className="font-mono font-bold uppercase tracking-tight text-text-primary">
            {t('home.status.strategy')}
          </span>
          <span className="rounded border border-border-default bg-bg-surface px-2 py-0.5 font-mono uppercase shadow-sm">
            {options.useMRV || options.useForwardChecking
              ? 'Heuristic CSP'
              : 'Naive Backtracking'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono font-bold uppercase tracking-tight text-text-primary">
            {t('home.status.logic')}
          </span>
          <div className="flex gap-2">
            <span
              className={`rounded px-2 py-0.5 font-mono font-bold transition-all ${
                options.useMRV
                  ? 'border border-primary/30 bg-primary/10 text-primary'
                  : 'bg-bg-surface opacity-30 italic'
              }`}
            >
              MRV
            </span>
            <span
              className={`rounded px-2 py-0.5 font-mono font-bold transition-all ${
                options.useForwardChecking
                  ? 'border border-primary/30 bg-primary/10 text-primary'
                  : 'bg-bg-surface opacity-30 italic'
              }`}
            >
              Forward-Check
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 border-border-default md:border-l md:pl-8">
          <span className="font-mono font-bold uppercase tracking-tight text-text-primary">
            {t('home.status.cluesT')}
          </span>
          <span className="rounded bg-bg-surface px-2 py-0.5 font-mono font-medium">
            {board.filter((v) => v !== 0).length} {t('home.status.clues')}
          </span>
        </div>
      </div>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};