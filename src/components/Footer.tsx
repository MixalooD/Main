import {GITHUB_PROFILE_URL, GITHUB_USERNAME} from '../data/seedProjects';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-zinc-400">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-display font-semibold text-zinc-900 dark:text-zinc-100">
            {GITHUB_USERNAME} Hub
          </span>
          <span aria-hidden="true">·</span>
          <span>Главная страница репозиториев и приложений Chrome</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="#overview"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Наверх
          </a>
          <a
            href="#repositories"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Репозитории
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            github.com/{GITHUB_USERNAME}
          </a>
        </div>
      </div>
    </footer>
  );
}
