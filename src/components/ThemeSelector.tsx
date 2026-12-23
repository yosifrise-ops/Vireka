import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

type ThemeSelectorProps = {
  className?: string;
  showLabel?: boolean;
};

/**
 * One-tap theme switch. The visible icon describes the action the next tap performs:
 * a sun switches to Light Mode; a moon switches back to the original Dark Mode.
 */
export default function ThemeSelector({ className = '', showLabel = false }: ThemeSelectorProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const NextIcon = isDark ? Sun : Moon;
  const nextLabel = isDark ? 'روشن' : 'تیره';

  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`maleka-theme-trigger maleka-header-icon-button inline-flex items-center justify-center gap-2 ${showLabel ? 'maleka-theme-trigger-labelled' : ''} ${className}`}
      aria-label={`تغییر به حالت ${nextLabel}`}
      title={`تغییر به حالت ${nextLabel}`}
      aria-pressed={!isDark}
    >
      <NextIcon aria-hidden="true" className="h-[18px] w-[18px]" />
      {showLabel && <span>حالت {nextLabel}</span>}
      <span className="sr-only">تغییر حالت نمایش به {nextLabel}</span>
    </button>
  );
}
