import React from 'react';
import { motion } from 'motion/react';
import { NavigationTab } from '../types';
import { translations } from '../data/translations';
import { Home, Music, Heart, Sparkles, Cake, Settings } from 'lucide-react';

interface NavigationProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  language: 'ar' | 'en';
  favoritesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onSelectTab,
  language,
  favoritesCount,
}) => {
  const t = translations[language];

  const navItems: { id: NavigationTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: t.tabs.home, icon: Home },
    { id: 'songs', label: t.tabs.songs, icon: Music },
    { id: 'favorites', label: t.tabs.favorites, icon: Heart },
    { id: 'dedication', label: t.tabs.dedication, icon: Sparkles },
    { id: 'birthday', label: t.tabs.birthday, icon: Cake },
    { id: 'settings', label: t.tabs.settings, icon: Settings },
  ];

  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-safe pt-2 bg-[#081538]/92 backdrop-blur-xl border-t border-[#F5B72C]/25 shadow-[0_-10px_30px_rgba(2,6,22,0.8)]"
    >
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition-all duration-300 min-w-[54px] ${
                isActive ? 'text-[#FFD85A]' : 'text-slate-400 hover:text-amber-100'
              }`}
            >
              {/* Active Background Pill Indicator */}
              {isActive && (
                <motion.div
                  layoutId="active-nav-glow"
                  className="absolute inset-0 bg-gradient-to-t from-[#F5B72C]/25 to-transparent rounded-xl border-b-2 border-[#FFD85A] shadow-[0_4px_16px_rgba(245,183,44,0.3)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center">
                <div className="relative">
                  <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                  {item.id === 'favorites' && favoritesCount > 0 && (
                    <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center shadow-[0_0_8px_rgba(244,63,94,0.8)]">
                      {favoritesCount}
                    </span>
                  )}
                </div>

                <span
                  className={`text-[11px] mt-1 font-medium transition-all ${
                    isActive ? 'text-[#FFD85A] font-bold' : 'text-slate-400'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
