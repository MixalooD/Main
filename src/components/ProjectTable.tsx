import {ArrowUpRight, Bookmark, BookmarkCheck} from 'lucide-react';
import type {HubItem, ProjectCategory} from '../types/hub';
import {formatShortDate} from '../utils/hubLogic';

interface ProjectTableProps {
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

export function ProjectTable({
  items,
  onTogglePin,
  onInspect,
  onResetFilters,
  onAddProject,
  hasActiveFilters,
}: ProjectTableProps) {
  if (items.length === 0) {
    return (
      <div className="heraldic-frame rounded-xl border border-[#CBB896] bg-[#FAF4E8] px-6 py-14 text-center dark:border-[#3D3124] dark:bg-[#221B15]">
        <h3 className="font-display text-2xl font-bold text-[#2B1F14] dark:text-[#F2E7D2]">
          {hasActiveFilters ? 'Ничего не найдено' : 'Нет добавленных проектов'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#614B36] dark:text-[#BFA98A]">
          Измените параметры поиска или добавьте новый репозиторий в каталог.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-[#A68B64] bg-[#FAF4E8] px-4 py-2 text-sm font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#5C4A36] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:bg-[#352A20]"
            >
              Сбросить фильтры
            </button>
          )}
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
          >
            Добавить проект
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="project-table"
      className="heraldic-frame overflow-x-auto rounded-xl border border-[#CBB896] bg-[#FAF4E8] dark:border-[#3D3124] dark:bg-[#221B15]"
    >
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#CBB896] text-xs font-medium text-[#614B36] dark:border-[#3D3124] dark:text-[#BFA98A]">
            <th scope="col" className="w-12 py-3 pr-2 pl-4">
              <span className="sr-only">Закрепление</span>
            </th>
            <th scope="col" className="px-3 py-3">
              Проект
            </th>
            <th scope="col" className="px-3 py-3">
              Категория и стек
            </th>
            <th scope="col" className="px-3 py-3">
              Ссылки
            </th>
            <th scope="col" className="px-3 py-3 text-right">
              Обновлён
            </th>
            <th scope="col" className="py-3 pr-4 pl-3 text-right">
              Действия
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DFCFAF] dark:divide-[#34291E]">
          {items.map((item) => (
            <tr
              key={item.id}
              className="transition-colors hover:bg-[#EFE5CC]/65 dark:hover:bg-[#2B221A]/80"
            >
              <td className="py-3 pr-2 pl-4 align-middle">
                <button
                  type="button"
                  onClick={() => onTogglePin(item.id)}
                  aria-label={item.pinned ? `Открепить ${item.name}` : `Закрепить ${item.name}`}
                  aria-pressed={item.pinned}
                  className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                    item.pinned
                      ? 'text-[#8C2D19] hover:bg-[#E6D8B8] dark:text-[#D4A759] dark:hover:bg-[#352A20]'
                      : 'text-[#8B7458] hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#8E7A60] dark:hover:bg-[#352A20] dark:hover:text-[#F2E7D2]'
                  }`}
                >
                  {item.pinned ? (
                    <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </td>
              <td className="max-w-[260px] px-3 py-3 align-middle">
                <div className="font-display text-lg font-bold text-[#2B1F14] dark:text-[#F2E7D2]">
                  {item.name}
                </div>
                <div className="truncate text-xs text-[#614B36] dark:text-[#BFA98A]">
                  {item.description}
                </div>
              </td>
              <td className="px-3 py-3 align-middle text-xs whitespace-nowrap text-[#4C3928] dark:text-[#D5C3AA]">
                <span>{CATEGORY_LABELS[item.category]}</span>
                {item.language && (
                  <>
                    <span aria-hidden="true" className="mx-1.5 text-[#8B672B] dark:text-[#D4A759]">
                      ·
                    </span>
                    <span>{item.language}</span>
                  </>
                )}
              </td>
              <td className="px-3 py-3 align-middle whitespace-nowrap">
                <div className="flex items-center gap-3 text-xs font-medium">
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2B1F14] underline-offset-4 hover:text-[#8C2D19] hover:underline dark:text-[#F2E7D2] dark:hover:text-[#D4A759]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {item.appUrl && (
                    <a
                      href={item.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#614B36] underline-offset-4 hover:text-[#8C2D19] hover:underline dark:text-[#BFA98A] dark:hover:text-[#D4A759]"
                    >
                      <span>Pages</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </td>
              <td className="font-mono tabular-nums px-3 py-3 text-right align-middle text-xs whitespace-nowrap text-[#614B36] dark:text-[#BFA98A]">
                {formatShortDate(item.updatedAt)}
              </td>
              <td className="py-3 pr-4 pl-3 text-right align-middle whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onInspect(item)}
                  aria-label={`Подробнее о ${item.name}`}
                  className="inline-flex min-h-8 cursor-pointer items-center rounded-md border border-[#CBB896] px-2.5 py-1 text-xs font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] dark:border-[#4D3E2E] dark:text-[#F2E7D2] dark:hover:border-[#D4A759] dark:hover:bg-[#352A20]"
                >
                  Подробнее
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
