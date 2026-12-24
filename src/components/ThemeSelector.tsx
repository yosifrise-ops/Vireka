import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemePreference } from '@/contexts/ThemeContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type ThemeSelectorProps = {
  className?: string;
  showLabel?: boolean;
};

const themeOptions: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'روشن', Icon: Sun },
  { value: 'dark', label: 'تیره', Icon: Moon },
  { value: 'system', label: 'مطابق دستگاه', Icon: Monitor },
];

export default function ThemeSelector({ className = '', showLabel = false }: ThemeSelectorProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const ActiveIcon = theme === 'system' ? Monitor : resolvedTheme === 'light' ? Sun : Moon;
  const currentLabel = themeOptions.find((option) => option.value === theme)?.label ?? 'مطابق دستگاه';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`maleka-theme-trigger maleka-header-icon-button inline-flex items-center justify-center gap-2 ${showLabel ? 'maleka-theme-trigger-labelled' : ''} ${className}`}
          aria-label={`حالت نمایش فعلی: ${currentLabel}. انتخاب حالت نمایش`}
          title={`حالت نمایش: ${currentLabel}`}
          aria-haspopup="menu"
        >
          <ActiveIcon aria-hidden="true" className="h-[18px] w-[18px]" />
          {showLabel && <span>{currentLabel}</span>}
          <span className="sr-only">انتخاب حالت روشن، تیره یا مطابق دستگاه</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} dir="rtl" className="maleka-theme-dropdown min-w-44">
        <DropdownMenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as ThemePreference)}>
          {themeOptions.map(({ value, label, Icon }) => (
            <DropdownMenuRadioItem key={value} value={value} className="maleka-theme-option cursor-pointer gap-2">
              <Icon aria-hidden="true" className="h-4 w-4" />
              <span>{label}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
