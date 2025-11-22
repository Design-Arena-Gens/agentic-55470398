"use client";

import { Moon, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import * as React from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const toggleTheme = React.useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="تغيير الوضع اللوني"
      onClick={toggleTheme}
      className="border border-transparent bg-white/30 text-brand-dark shadow-sm backdrop-blur transition hover:border-brand/50 hover:bg-white/60 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
    >
      <SunMedium className="h-5 w-5 dark:hidden" />
      <Moon className="hidden h-5 w-5 dark:block" />
    </Button>
  );
}
