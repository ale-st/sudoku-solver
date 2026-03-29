import { CheckCircle2, MousePointer2, Play, X } from "lucide-react";
import React from "react";
import { useTranslation, Trans } from "react-i18next";

interface TutorialModalProps {
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-zoom-in">
        {/* Header */}
        <div className="bg-black p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold tracking-tighter uppercase">
              {t("tutorial.title")}
            </h2>
            <p className="text-white/70 text-sm font-medium">
              {t("tutorial.subtitle")}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-bg-surface p-3 rounded-lg">
              <Play size={20} className="text-black" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-sm uppercase">
                {t("tutorial.steps.generate.title")}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                <Trans
                  i18nKey="tutorial.steps.generate.description"
                  components={{ strong: <span className="font-bold text-black" /> }}
                />
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-bg-surface p-3 rounded-lg">
              <CheckCircle2 size={20} className="text-primary" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-sm uppercase">
                {t("tutorial.steps.solve.title")}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                <Trans
                  i18nKey="tutorial.steps.solve.description"
                  components={{ em: <span className="font-bold text-primary italic" /> }}
                />
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-bg-surface p-3 rounded-lg">
              <MousePointer2 size={20} className="text-black" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-sm uppercase">
                {t("tutorial.steps.manual.title")}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {t("tutorial.steps.manual.description")}
              </p>
            </div>
          </div>

          {/* Action */}
          <button
            onClick={onClose}
            className="mt-4 w-full bg-black text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all active:scale-[0.98]"
          >
            {t("tutorial.cta")}
          </button>
        </div>
      </div>
    </div>
  );
};
