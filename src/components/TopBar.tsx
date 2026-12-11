import {Plus, Shield} from 'lucide-react';

interface TopBarProps {
  onAddProject: () => void;
}

export function TopBar({onAddProject}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#CBB896] bg-[#F6EFE1]/95 backdrop-blur-md dark:border-[#3D3124] dark:bg-[#17120E]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="font-display inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-2xl font-bold tracking-tight text-[#2B1F14] transition-colors hover:text-[#8C2D19] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19] dark:text-[#F2E7D2] dark:hover:text-[#D4A759]"
        >
          <Shield className="h-5 w-5 text-[#8C2D19] dark:text-[#D4A759]" aria-hidden="true" />
          <span>MixalooD</span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-7 text-sm font-medium text-[#614B36] md:flex dark:text-[#BFA98A]"
        >
          <a
            href="#overview"
            className="shrink-0 whitespace-nowrap py-1 underline-offset-4 transition-colors hover:text-[#2B1F14] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19] dark:hover:text-[#F2E7D2]"
          >
            Обзор
          </a>
          <a
            href="#repositories"
            className="shrink-0 whitespace-nowrap py-1 underline-offset-4 transition-colors hover:text-[#2B1F14] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19] dark:hover:text-[#F2E7D2]"
          >
            Репозитории
          </a>
          <a
            href="#chrome-github"
            className="shrink-0 whitespace-nowrap py-1 underline-offset-4 transition-colors hover:text-[#2B1F14] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19] dark:hover:text-[#F2E7D2]"
          >
            GitHub и Chrome
          </a>
          <a
            href="#export"
            className="shrink-0 whitespace-nowrap py-1 underline-offset-4 transition-colors hover:text-[#2B1F14] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19] dark:hover:text-[#F2E7D2]"
          >
            Экспорт
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:bg-[#C44D36] dark:text-[#FAF4E8] dark:hover:bg-[#D45B43]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Добавить проект</span>
          </button>
        </div>
      </div>
    </header>
  );
}
