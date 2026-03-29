import { Info } from 'lucide-react';

export const Toggle = ({
  label,
  enabled,
  onToggle,
  description,
  variant = 'default',
}: {
  label: string;
  enabled: boolean;
  onToggle: () => void;
  description: string;
  variant?: 'default' | 'compact';
}) => {
  const isCompact = variant === 'compact';

  return (
    <div
      className={`flex flex-col transition-all hover:border-primary/30 rounded-2xl border border-border-default ${
        isCompact ? 'bg-bg-surface p-5 gap-4' : 'bg-white p-6 gap-4'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <span
            className={`font-bold uppercase tracking-tight text-text-primary ${
              isCompact ? 'text-[11px]' : 'text-sm'
            }`}
          >
            {label}
          </span>
        </div>
        <button
          onClick={onToggle}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none ${
            enabled ? 'bg-primary' : 'bg-border-default'
          }`}
        >
          <span
            className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ${
              enabled ? 'translate-x-[18px]' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>
      
      {isCompact ? (
        <p className="text-[10px] leading-relaxed text-text-secondary font-medium">
          {description}
        </p>
      ) : (
        <div className="flex items-start gap-2.5 text-[11px] text-text-secondary leading-relaxed">
          <Info size={13} className="mt-0.5 shrink-0 opacity-60" />
          <p className="font-medium">{description}</p>
        </div>
      )}
    </div>
  );
};
