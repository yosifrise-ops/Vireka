import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

type ThemeSelectorProps = {
  className?: string;
  showLabel?: boolean;
};

export default function ThemeSelector({ className = '', showLabel = false }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const NextIcon = nextTheme === 'light' ? Sun : Moon;
  const nextLabel = nextTheme === 'light' ? 'روشن' : 'تیره';

  return (
    <button
      type="button"
      className={`maleka-theme-trigger maleka-header-icon-button inline-flex items-center justify-center gap-2 ${showLabel ? 'maleka-theme-trigger-labelled' : ''} ${className}`}
      onClick={() => setTheme(nextTheme)}
      aria-label={`تغییر به حالت ${nextLabel}`}
      aria-pressed={theme === 'light'}
      title={`فعال کردن حالت ${nextLabel}`}
    >
      <NextIcon aria-hidden="true" className="h-[18px] w-[18px]" />
      {showLabel && <span>{nextLabel}</span>}
      <span className="sr-only">تغییر حالت روشن و تیره</span>
    </button>
  );
}
