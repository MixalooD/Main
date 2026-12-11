import {ArrowUpRight, Search, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {GITHUB_PROFILE_URL, GITHUB_USERNAME, HERO_VISUAL_URL} from '../data/seedProjects';
import type {HubStats} from '../types/hub';
import {PWAInstallButton} from './PWAInstallButton';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onQuickOpenFirstMatch: () => void;
  stats: HubStats;
  lastSyncedLabel: string;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  onQuickOpenFirstMatch,
  stats,
  lastSyncedLabel,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === '/' && !isInputFocused) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="overview" className="mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6 lg:px-8 lg:pt-10">
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              <span>{GITHUB_USERNAME}</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>GitHub Pages и стартовая страница Chrome</span>
            </p>

            <h1 className="font-display text-balance mt-2.5 text-[clamp(1.95rem,3.4vw,2.95rem)] leading-[1.1] font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Главная страница всех репозиториев и приложений
            </h1>

            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
              Единая точка входа для публичных проектов{' '}
              <span className="font-mono text-sm text-zinc-900 dark:text-zinc-100">
                github.com/{GITHUB_USERNAME}
              </span>
              : мгновенный переход к коду и веб-приложениям, синхронизация с GitHub API и готовый
              экспорт конфигурации для расширения Chrome.
            </p>
          </div>

          <div className="mt-6 space-y-3.5">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                onQuickOpenFirstMatch();
              }}
              className="relative"
            >
              <label htmlFor="hub-quick-search" className="sr-only">
                Поиск по репозиториям и приложениям
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="hub-quick-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Поиск: book-mixa-3, HRL, RP, SSL…"
                className="h-11 w-full rounded-xl border border-zinc-300 bg-white pr-11 pl-11 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#60A5FA]"
              />
              <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-1.5">
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Очистить поиск"
                    onClick={() => onSearchChange('')}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] text-zinc-500 sm:inline-block dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                    /
                  </kbd>
                )}
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>Профиль MixalooD на GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <PWAInstallButton />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-56 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:h-64 lg:h-full dark:border-zinc-800 dark:bg-[#121215]">
            {!imageFailed ? (
              <img
                src={HERO_VISUAL_URL}
                alt="Минималистичная архитектурная композиция рабочего пространства MixalooD Hub"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 p-6 text-center text-white">
                <span className="font-display text-2xl font-bold tracking-tight">MixalooD Hub</span>
                <span className="mt-1 font-mono text-xs text-zinc-400">
                  github.com/{GITHUB_USERNAME}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <dl
        aria-label="Сводка по проектам"
        className="mt-7 grid grid-cols-2 border-y border-zinc-200 py-4 lg:grid-cols-4 dark:border-zinc-800"
      >
        <div className="pr-4">
          <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Публичные репозитории
          </dt>
          <dd
            data-testid="stat-public-repos"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
          >
            {stats.publicRepos}
          </dd>
        </div>

        <div className="border-l border-zinc-200 px-4 dark:border-zinc-800">
          <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            С веб-запуском (Pages)
          </dt>
          <dd
            data-testid="stat-app-links"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
          >
            {stats.withAppUrl}
          </dd>
        </div>

        <div className="mt-4 border-t border-zinc-200 pt-4 pr-4 lg:mt-0 lg:border-t-0 lg:border-l lg:px-4 lg:pt-0 dark:border-zinc-800">
          <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Закреплено</dt>
          <dd
            data-testid="stat-pinned"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
          >
            {stats.pinnedCount}
          </dd>
        </div>

        <div className="mt-4 border-t border-l border-zinc-200 pt-4 pl-4 lg:mt-0 lg:border-t-0 lg:pt-0 dark:border-zinc-800">
          <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Всего в хабе · синхронизация
          </dt>
          <dd className="mt-1 flex items-baseline gap-2">
            <span
              data-testid="stat-total"
              className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
            >
              {stats.total}
            </span>
            <span className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              {lastSyncedLabel}
            </span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
