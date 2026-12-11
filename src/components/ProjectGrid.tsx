import {ArrowUpRight, Bookmark, BookmarkCheck, FolderGit2, Globe, SlidersHorizontal} from 'lucide-react';
import type {HubItem, ProjectCategory} from '../types/hub';
import {formatShortDate} from '../utils/hubLogic';

interface ProjectGridProps {
  items: HubItem[];
  onTogglePin: (id: string) => void;
  onInspect: (item: HubItem) => void;
  onResetFilters: () => void;
  onAddProject: () => void;
  hasActiveFilters: boolean;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  repository: 'Репозиторий',
  app: 'Приложение',
  tool: 'Инструмент',
};

export function ProjectGrid({
  items,
  onTogglePin,
  onInspect,
  onResetFilters,
  onAddProject,
  hasActiveFilters,
}: ProjectGridProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center dark:border-zinc-800 dark:bg-[#121215]">
        <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          {hasActiveFilters ? 'По текущему запросу проекты не найдены' : 'Список проектов пока пуст'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          {hasActiveFilters
            ? 'Попробуйте изменить текст поиска или сбросить активный фильтр категорий.'
            : 'Добавьте GitHub-репозиторий или ссылку на веб-приложение Chrome, чтобы закрепить его на главной странице.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Сбросить фильтры
            </button>
          )}
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Добавить проект
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="project-grid"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {items.map((item) => (
        <article
          key={item.id}
          data-testid={`project-card-${item.id}`}
          className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-700"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                <span>{item.visibility === 'public' ? 'Публичный' : 'Приватный'}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span>{CATEGORY_LABELS[item.category]}</span>
                {item.language && (
                  <>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{item.language}</span>
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => onTogglePin(item.id)}
                aria-label={item.pinned ? `Открепить ${item.name}` : `Закрепить ${item.name}`}
                aria-pressed={item.pinned}
                className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  item.pinned
                    ? 'text-[#2563EB] hover:bg-blue-50 dark:text-[#60A5FA] dark:hover:bg-blue-950/50'
                    : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                {item.pinned ? (
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="mt-3">
              <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {item.name}
              </h3>
              <p className="font-mono mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
                {item.repoUrl ? item.repoUrl.replace(/^https?:\/\//, '') : item.appUrl.replace(/^https?:\/\//, '')}
              </p>
            </div>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {item.description}
            </p>
          </div>

          <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
            <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono tabular-nums">
                Обновлён {formatShortDate(item.updatedAt)}
              </span>
              {item.stars > 0 && (
                <span className="font-mono tabular-nums">Звёзды: {item.stars}</span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {item.repoUrl && (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {item.appUrl && (
                <a
                  href={item.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Открыть</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onInspect(item)}
                aria-label={`Подробнее о ${item.name}`}
                className="ml-auto inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Подробнее</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
