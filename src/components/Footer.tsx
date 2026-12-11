import {GITHUB_PROFILE_URL, GITHUB_USERNAME} from '../data/seedProjects';

export function Footer() {
  return (
    <footer className="border-t border-[#CBB896] bg-[#EFE5CC] dark:border-[#3D3124] dark:bg-[#120E0B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#614B36] sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-[#BFA98A]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-display text-base font-bold text-[#2B1F14] dark:text-[#F2E7D2]">
            {GITHUB_USERNAME} Hub
          </span>
          <span aria-hidden="true" className="text-[#8B672B] dark:text-[#D4A759]">
            ◆
          </span>
          <span>Главная страница репозиториев и приложений Chrome</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="#overview"
            className="transition-colors hover:text-[#2B1F14] dark:hover:text-[#F2E7D2]"
          >
            Наверх
          </a>
          <a
            href="#repositories"
            className="transition-colors hover:text-[#2B1F14] dark:hover:text-[#F2E7D2]"
          >
            Репозитории
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2B1F14] dark:hover:text-[#F2E7D2]"
          >
            github.com/{GITHUB_USERNAME}
          </a>
        </div>
      </div>
    </footer>
  );
}
