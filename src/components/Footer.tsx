import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

export const Footer = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.levels'), path: '/levels' },
    { name: t('nav.theory'), path: '/theory' },
    { name: t('nav.settings'), path: '/settings' },
    { name: t('nav.help'), path: '/help' },
  ];

  return (
    <footer className="mt-16 pt-12 flex flex-col gap-8 border-t border-border-default pb-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col">
          <span className="font-black uppercase tracking-tighter text-2xl">
            Sudoku<span className="text-primary"> Solver</span>
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-[11px] font-bold uppercase tracking-widest">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-all duration-300 ${
                  isActive
                    ? 'text-primary pointer-events-none'
                    : 'text-text-secondary hover:text-primary active:scale-95'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="block h-0.5 w-full bg-primary mt-1 animate-scale-in" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-border-default/50">
        <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-text-secondary/60">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-success animate-pulse" />
            {t('footer.build')+`-${import.meta.env.VITE_BUILD_NUMBER}`}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {import.meta.env.VITE_GITHUB_URL && (
              <a
                href={import.meta.env.VITE_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-all active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            )}
            {import.meta.env.VITE_LINKEDIN_URL && (
              <a
                href={import.meta.env.VITE_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-all active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            )}
          </div>
          <div className="h-4 w-px bg-border-default" />
          {import.meta.env.VITE_PORTFOLIO_URL ? (
            <a
              href={import.meta.env.VITE_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-text-primary hover:text-primary transition-all"
            >
              © {new Date().getFullYear()} {import.meta.env.VITE_AUTHOR_NAME}
            </a>
          ) : (
            <span className="text-[11px] font-bold text-text-primary">
              © {new Date().getFullYear()} {import.meta.env.VITE_AUTHOR_NAME}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
};
