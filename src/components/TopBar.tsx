import {Plus} from 'lucide-react';

interface TopBarProps {
  onAddProject: () => void;
}

export function TopBar({onAddProject}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/90 bg-[#FAFAFA]/92 backdrop-blur-md dark:border-zinc-800/90 dark:bg-[#09090B]/92">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-zinc-950 transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-zinc-50 dark:hover:text-[#60A5FA]"
        >
          MixalooD
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-400"
        >
          <a
            href="#overview"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:hover:text-zinc-50"
          >
            Обзор
          </a>
          <a
            href="#repositories"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:hover:text-zinc-50"
          >
            Репозитории
          </a>
          <a
            href="#chrome-github"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:hover:text-zinc-50"
          >
            GitHub и Chrome
          </a>
          <a
            href="#export"
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:hover:text-zinc-50"
          >
            Экспорт
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Добавить проект</span>
          </button>
        </div>
      </div>
    </header>
  );
}
