import { BookOpen, LayoutGrid, LifeBuoy, Plus, Settings } from 'lucide-react';

import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

export const Sidebar = () => {
  const { t } = useTranslation();

  const navItemsTop = [
    { icon: LayoutGrid, path: '/', label: t('nav.home') },
    { icon: Plus, path: '/levels', label: t('nav.levels') },
    { icon: BookOpen, path: '/theory', label: t('nav.theory') },
    { icon: Settings, path: '/settings', label: t('nav.settings') },
    { icon: LifeBuoy, path: '/help', label: t('nav.help') },
  ];

  return (
    <aside className="fixed left-0 top-0 flex h-full w-16 flex-col items-center justify-between border-r border-border-default bg-bg-sidebar py-8 text-text-secondary">
      <div className="flex flex-col gap-6">
        {navItemsTop.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex h-10 w-10 items-center justify-center transition-colors hover:text-text-on-dark ${
                isActive ? 'text-text-on-dark' : 'text-text-secondary'
              }`
            }
            title={item.label}
          >
            <item.icon size={20} />
          </NavLink>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="mt-4 py-4">
          <span className="block -rotate-90 select-none font-mono text-[10px] tracking-widest text-text-secondary">
            © 2026
          </span>
        </div>
      </div>
    </aside>
  );
};
