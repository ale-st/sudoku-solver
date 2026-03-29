import { Check, Languages, Layout, Zap } from "lucide-react";

import { useTranslation } from "react-i18next";

import { Footer } from "../components/Footer";
import { useSudokuContext } from "../context/SudokuContext";

import { Toggle } from "../components/Toggle";

export const Settings = () => {
  const { t, i18n } = useTranslation();
  const { options, setOptions } = useSudokuContext();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-16">
      {/* Header */}
      <header className="flex flex-col gap-3">
        <h1 className="text-5xl font-bold tracking-tighter lg:text-6xl uppercase">
          {t("settings.title")}
        </h1>
        <p className="text-sm text-text-secondary font-medium max-w-md leading-relaxed">
          {t("settings.description")}
        </p>
      </header>

      {/* Settings Content */}
      <div className="flex max-w-4xl flex-col gap-10">
        {/* Language Settings */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1 bg-primary rounded-full" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              {t("settings.language")}
            </h2>
          </div>

          <div className="flex flex-col gap-6 rounded-2xl border border-border-default bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Languages size={20} className="text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold uppercase tracking-tight text-sm">
                    {t("settings.language_label")}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">
                    {t("settings.language_sublabel")}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 p-1 bg-bg-surface rounded-lg border border-border-default">
                <button
                  onClick={() => changeLanguage("en")}
                  className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${
                    i18n.language.startsWith("en")
                      ? "bg-white text-primary shadow-sm ring-1 ring-border-default"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => changeLanguage("pt")}
                  className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${
                    i18n.language.startsWith("pt")
                      ? "bg-white text-primary shadow-sm ring-1 ring-border-default"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  Português
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Settings */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1 bg-primary rounded-full" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              {t("settings.visual")}
            </h2>
          </div>

          <div className="flex flex-col gap-6 rounded-2xl border border-border-default bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Zap size={20} className="text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold uppercase tracking-tight text-sm">
                    {t("settings.speed")}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">
                    {t("settings.speed_desc")}
                  </span>
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-2xl font-bold text-primary">
                  {options.speed}
                </span>
                <span className="text-[10px] font-bold text-text-secondary uppercase">
                  ms
                </span>
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={options.speed}
              onChange={(e) =>
                setOptions({ speed: parseInt(e.target.value, 10) })
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-bg-surface accent-primary"
            />

            <div className="flex justify-between text-[10px] font-bold text-text-secondary uppercase tracking-widest px-1">
              <span>{t("settings.speed_instant")}</span>
              <span>{t("settings.speed_slow")}</span>
            </div>
          </div>
        </section>

        {/* Generation Settings */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1 bg-primary rounded-full" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              {t("settings.generation")}
            </h2>
          </div>

          <div className="flex flex-col gap-6 rounded-2xl border border-border-default bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Layout size={20} className="text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold uppercase tracking-tight text-sm">
                    {t("settings.difficulty")}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">
                    {t("settings.difficulty_sublabel")}
                  </span>
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-2xl font-bold text-primary">
                  {options.difficulty}
                </span>
                <span className="text-[10px] font-bold text-text-secondary uppercase">
                  {t("settings.clues")}
                </span>
              </div>
            </div>

            <input
              type="range"
              min="17"
              max="50"
              step="1"
              value={options.difficulty}
              onChange={(e) =>
                setOptions({ difficulty: parseInt(e.target.value, 10) })
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-bg-surface accent-primary"
            />

            <div className="flex justify-between text-[10px] font-bold text-text-secondary uppercase tracking-widest px-1">
              <span className={options.difficulty < 24 ? "text-error" : ""}>
                {t("settings.diff_extreme")}
              </span>
              <span
                className={
                  options.difficulty >= 24 && options.difficulty < 30
                    ? "text-error"
                    : ""
                }
              >
                {t("settings.diff_hard")}
              </span>
              <span
                className={
                  options.difficulty >= 30 && options.difficulty < 36
                    ? "text-primary"
                    : ""
                }
              >
                {t("settings.diff_medium")}
              </span>
              <span className={options.difficulty >= 36 ? "text-success" : ""}>
                {t("settings.diff_easy")}
              </span>
            </div>
          </div>
        </section>

        {/* Solving Logic Settings */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1 bg-primary rounded-full" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">
              {t("settings.logic")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Toggle
              label={t("settings.forward_checking")}
              description={t("settings.forward_checking_desc")}
              enabled={options.useForwardChecking}
              onToggle={() =>
                setOptions({ useForwardChecking: !options.useForwardChecking })
              }
            />
            <Toggle
              label={t("settings.mrv")}
              description={t("settings.mrv_desc")}
              enabled={options.useMRV}
              onToggle={() => setOptions({ useMRV: !options.useMRV })}
            />
          </div>
        </section>

        {/* Info Box */}
        <div className="rounded-xl bg-bg-surface border border-border-default p-6 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <Check size={14} />
            <span>{t("settings.pro_tip")}</span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {t("settings.pro_tip_desc")}
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};
