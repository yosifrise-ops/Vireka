import { Check, Moon, Sun } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme, type ThemePreference } from '@/contexts/ThemeContext';

type ThemeSelectorProps = {
  className?: string;
  showLabel?: boolean;
};

const options: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'dark', label: 'حالت تیره', Icon: Moon },
  { value: 'light', label: 'حالت روشن', Icon: Sun },
];

export default function ThemeSelector({ className = '', showLabel = false }: ThemeSelectorProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const ActiveIcon = resolvedTheme === 'dark' ? Moon : Sun;
  const activeLabel = resolvedTheme === 'dark' ? 'تیره' : 'روشن';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`maleka-theme-trigger inline-flex ${showLabel ? 'maleka-theme-trigger-labelled' : ''} ${className}`}
          aria-label={`پوسته ${activeLabel}`}
          title={`پوسته ${activeLabel}`}
          aria-haspopup="menu"
        >
          <ActiveIcon aria-hidden="true" className="h-[18px] w-[18px]" />
          {showLabel && <span>پوسته سایت</span>}
          <span className="sr-only">انتخاب پوسته سایت</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="bottom" sideOffset={8} collisionPadding={12} className="maleka-theme-dropdown w-48 max-w-[calc(100vw-1.5rem)]">
        <DropdownMenuLabel>انتخاب حالت نمایش</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map(({ value, label, Icon }) => (
          <DropdownMenuItem
            key={value}
            onSelect={() => setTheme(value)}
            aria-current={theme === value ? 'true' : undefined}
            className={`maleka-theme-option ${theme === value ? 'is-selected' : ''}`}
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            <span>{label}</span>
            {theme === value && <Check aria-hidden="true" className="mr-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
