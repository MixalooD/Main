import {ArrowUpRight, Search, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {HERO_VISUAL_URL} from '../assets/visuals';
import {GITHUB_PROFILE_URL, GITHUB_USERNAME} from '../data/seedProjects';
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
            <p className="text-sm font-medium text-[#8B672B] dark:text-[#D4A759]">
              <span>{GITHUB_USERNAME}</span>
              <span aria-hidden="true" className="mx-2">
                ◆
              </span>
              <span>Свод репозиториев GitHub и приложений Chrome</span>
            </p>

            <h1 className="font-display text-balance mt-2.5 text-[clamp(2.25rem,3.9vw,3.45rem)] leading-[1.06] font-bold tracking-tight text-[#2B1F14] dark:text-[#F2E7D2]">
              Главная страница всех репозиториев и приложений
            </h1>

            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#4C3928] dark:text-[#D5C3AA]">
              Единый каталог публичных проектов{' '}
              <span className="font-mono text-xs text-[#2B1F14] dark:text-[#F2E7D2]">
                github.com/{GITHUB_USERNAME}
              </span>{' '}
              — от «Полки XVII–XVIII веков» до учебных приложений и инструментов. Быстрый запуск
              GitHub Pages, синхронизация и установка в Chrome.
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
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8B672B] dark:text-[#BFA98A]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="hub-quick-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Поиск: book-mixa-3, HRL, RP, SSL…"
                className="h-11 w-full rounded-xl border border-[#B8A17E] bg-[#FAF4E8] pr-11 pl-11 text-sm text-[#2B1F14] placeholder:text-[#7D664D] transition-colors focus:border-[#8C2D19] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:placeholder:text-[#9C876C] dark:focus:border-[#D4A759]"
              />
              <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-1.5">
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Очистить поиск"
                    onClick={() => onSearchChange('')}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#614B36] transition-colors hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#33291F] dark:hover:text-[#F2E7D2]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className="hidden rounded border border-[#CBB896] bg-[#EFE5CC] px-1.5 py-0.5 font-mono text-[11px] text-[#614B36] sm:inline-block dark:border-[#4D3E2E] dark:bg-[#2B221A] dark:text-[#BFA98A]">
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
                className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2B1F14] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#3F2E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:bg-[#F2E7D2] dark:text-[#1D1712] dark:hover:bg-[#FAF4E8]"
              >
                <span>Профиль MixalooD на GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <PWAInstallButton />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="heraldic-frame relative h-56 overflow-hidden rounded-2xl border border-[#A68B64] bg-[#2B1F14] sm:h-64 lg:h-full dark:border-[#5C4A36]">
            {!imageFailed ? (
              <img
                src={HERO_VISUAL_URL}
                alt="Рыцарский письменный стол с пергаментными свитками, сургучной печатью и гербовым шлемом"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B1F14] via-[#382819] to-[#572014] p-6 text-center text-[#FAF4E8]">
                <span className="font-display text-3xl font-bold tracking-tight">MixalooD Hub</span>
                <span className="mt-1 font-mono text-xs text-[#D9C79F]">
                  github.com/{GITHUB_USERNAME}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <dl
        aria-label="Сводка по проектам"
        className="mt-7 grid grid-cols-2 border-y border-[#CBB896] py-4 lg:grid-cols-4 dark:border-[#3D3124]"
      >
        <div className="pr-4">
          <dt className="text-xs font-medium text-[#614B36] dark:text-[#BFA98A]">
            Публичные репозитории
          </dt>
          <dd
            data-testid="stat-public-repos"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#2B1F14] dark:text-[#F2E7D2]"
          >
            {stats.publicRepos}
          </dd>
        </div>

        <div className="border-l border-[#CBB896] px-4 dark:border-[#3D3124]">
          <dt className="text-xs font-medium text-[#614B36] dark:text-[#BFA98A]">
            Страницы GitHub Pages
          </dt>
          <dd
            data-testid="stat-app-links"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#2B1F14] dark:text-[#F2E7D2]"
          >
            {stats.withAppUrl}
          </dd>
        </div>

        <div className="mt-4 border-t border-[#CBB896] pt-4 pr-4 lg:mt-0 lg:border-t-0 lg:border-l lg:px-4 lg:pt-0 dark:border-[#3D3124]">
          <dt className="text-xs font-medium text-[#614B36] dark:text-[#BFA98A]">Закреплено</dt>
          <dd
            data-testid="stat-pinned"
            className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#2B1F14] dark:text-[#F2E7D2]"
          >
            {stats.pinnedCount}
          </dd>
        </div>

        <div className="mt-4 border-t border-l border-[#CBB896] pt-4 pl-4 lg:mt-0 lg:border-t-0 lg:pt-0 dark:border-[#3D3124]">
          <dt className="text-xs font-medium text-[#614B36] dark:text-[#BFA98A]">
            Всего в хабе · синхронизация
          </dt>
          <dd className="mt-1 flex items-baseline gap-2">
            <span
              data-testid="stat-total"
              className="font-mono tabular-nums text-2xl font-semibold text-[#2B1F14] dark:text-[#F2E7D2]"
            >
              {stats.total}
            </span>
            <span className="truncate text-xs text-[#614B36] dark:text-[#BFA98A]">
              {lastSyncedLabel}
            </span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
