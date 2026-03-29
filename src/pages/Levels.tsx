import {
  Activity,
  BarChart,
  ClipboardPaste,
  TrendingUp,
  Zap,
} from 'lucide-react';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { useSudokuContext } from '../context/SudokuContext';

import { MiniGrid } from '../components/MiniGrid';

import { Toggle } from '../components/Toggle';

export const Levels = () => {
  const { t } = useTranslation();
  const { generateGame, loadPuzzle, options, setOptions, isSolving } =
    useSudokuContext();
  const navigate = useNavigate();
  const [customInput, setCustomInput] = useState('');

  // Build the levels array inside the component so t() is in scope
  const levels = [
    {
      id: 'easy',
      name: t('levels.level_easy_name'),
      clues: 36,
      previewColor: 'bg-success/40',
      description: t('levels.level_easy_desc'),
      icon: <Zap className="text-success" size={20} />,
      color: 'border-success/20 hover:border-success',
    },
    {
      id: 'medium',
      name: t('levels.level_medium_name'),
      clues: 30,
      previewColor: 'bg-primary/40',
      description: t('levels.level_medium_desc'),
      icon: <TrendingUp className="text-primary" size={20} />,
      color: 'border-primary/20 hover:border-primary',
    },
    {
      id: 'hard',
      name: t('levels.level_hard_name'),
      clues: 24,
      previewColor: 'bg-black/40',
      description: t('levels.level_hard_desc'),
      icon: <BarChart className="text-black" size={20} />,
      color: 'border-black/20 hover:border-black',
    },
    {
      id: 'extreme',
      name: t('levels.level_extreme_name'),
      clues: 17,
      previewColor: 'bg-error/40',
      description: t('levels.level_extreme_desc'),
      icon: <Activity className="text-error" size={20} />,
      color: 'border-error/20 hover:border-error',
    },
  ];

  const handleSelectLevel = (clues: number) => {
    generateGame(clues);
    navigate('/');
  };

  const handleCustomLoad = () => {
    if (customInput.trim().length === 81) {
      loadPuzzle(customInput.trim());
      navigate('/');
    } else {
      alert(t('levels.invalid_puzzle'));
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-16">
      {/* Header */}
      <header className="flex flex-col gap-3">
        <h1 className="text-5xl font-bold tracking-tighter lg:text-3xl uppercase">
          {t('levels.title')}
        </h1>
        <p className="text-sm font-medium leading-relaxed text-text-secondary max-w-sm">
          {t('levels.subtitle')}
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
        {/* Level Grid */}
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-1 gap-4">
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => handleSelectLevel(level.clues)}
              disabled={isSolving}
              className={`group flex items-center gap-8 rounded-3xl border-2 bg-white p-6 text-left transition-all hover:scale-[1.01] hover:shadow-2xl disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed ${level.color}`}
            >
              <MiniGrid clues={level.clues} activeColor={level.previewColor} />
              <div className="flex-1 flex flex-col gap-1 pr-4">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-bg-surface p-1.5">
                    {level.icon}
                  </div>
                  <h2 className="text-xl font-black uppercase tracking-tighter italic">
                    {level.name}
                  </h2>
                </div>
                <p className="text-[10px] font-mono font-bold text-text-secondary">
                  ~{level.clues} {t('levels.initial_constraints')}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary line-clamp-2">
                  {level.description}
                </p>
              </div>
              <div className="h-10 w-10 shrink-0 rounded-full bg-bg-surface flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                →
              </div>
            </button>
          ))}
        </div>

        {/* Custom Section */}
        <div className="flex flex-col gap-8">
          {/* Algorithm Heuristics */}
          <div className="flex flex-col gap-4 rounded-3xl border border-border-default bg-white p-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary px-1">
              {t('levels.heuristics_title')}
            </h3>
            <div className="flex flex-col gap-3">
              <Toggle
                label={t('levels.fc_label')}
                description={t('levels.fc_short_desc')}
                enabled={options.useForwardChecking}
                onToggle={() =>
                  setOptions({
                    useForwardChecking: !options.useForwardChecking,
                  })
                }
                variant="compact"
              />
              <Toggle
                label={t('levels.mrv_label')}
                description={t('levels.mrv_short_desc')}
                enabled={options.useMRV}
                onToggle={() => setOptions({ useMRV: !options.useMRV })}
                variant="compact"
              />
            </div>
          </div>

          {/* Puzzle Clipboard */}
          <div className="flex flex-col gap-6 rounded-3xl border border-dashed border-border-default bg-white p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <ClipboardPaste size={24} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-sm font-bold uppercase tracking-tight">
                  {t('levels.clipboard_title')}
                </h3>
                <p className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">
                  {t('levels.clipboard_sublabel')}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <textarea
                placeholder={t('levels.clipboard_placeholder')}
                value={customInput}
                onChange={(e) =>
                  setCustomInput(
                    e.target.value.replace(/[^0-9.]/g, '').slice(0, 81),
                  )
                }
                className="h-32 w-full resize-none rounded-2xl border border-border-default bg-bg-surface p-4 font-mono text-xs focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <div className="flex justify-between items-center text-[10px] font-bold text-text-secondary uppercase tracking-widest px-1">
                <span>
                  {81 - customInput.length} {t('levels.remaining')}
                </span>
                <span
                  className={customInput.length === 81 ? 'text-success' : ''}
                >
                  {customInput.length}/81
                </span>
              </div>
            </div>

            <button
              disabled={customInput.length !== 81 || isSolving}
              onClick={handleCustomLoad}
              className="w-full rounded-2xl bg-black py-4 font-black uppercase tracking-widest text-white transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed"
            >
              {t('levels.launch_button')}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
