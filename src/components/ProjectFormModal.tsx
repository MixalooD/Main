import {X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {HubItem, ProjectCategory, ProjectFormValues} from '../types/hub';
import {validateProjectInput} from '../utils/hubLogic';

interface ProjectFormModalProps {
  isOpen: boolean;
  editingItem: HubItem | null;
  onClose: () => void;
  onSubmit: (values: ProjectFormValues, editingId?: string) => void;
}

const EMPTY_FORM: ProjectFormValues = {
  name: '',
  repoUrl: '',
  appUrl: '',
  description: '',
  category: 'repository',
  language: '',
  notes: '',
};

export function ProjectFormModal({
  isOpen,
  editingItem,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const [values, setValues] = useState<ProjectFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormValues | 'links', string>>>(
    {},
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    if (editingItem) {
      setValues({
        name: editingItem.name,
        repoUrl: editingItem.repoUrl,
        appUrl: editingItem.appUrl,
        description: editingItem.description,
        category: editingItem.category,
        language: editingItem.language,
        notes: editingItem.notes,
      });
    } else {
      setValues(EMPTY_FORM);
    }
    setErrors({});
  }, [isOpen, editingItem]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateProjectInput(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onSubmit(values, editingItem?.id);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-form-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A130D]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="heraldic-frame max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#A68B64] bg-[#FAF4E8] p-6 dark:border-[#5C4A36] dark:bg-[#221B15]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="project-form-title"
              className="font-display text-2xl font-bold text-[#2B1F14] dark:text-[#F2E7D2]"
            >
              {editingItem ? `Редактировать «${editingItem.name}»` : 'Добавить проект в хаб'}
            </h2>
            <p className="mt-1 text-xs text-[#614B36] dark:text-[#BFA98A]">
              Закрепите новый репозиторий GitHub или веб-приложение для быстрого запуска в Chrome.
            </p>
          </div>
          <button
            type="button"
            aria-label="Закрыть форму проекта"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#614B36] transition-colors hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#33291F] dark:hover:text-[#F2E7D2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="project-name-input"
              className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
            >
              Название проекта *
            </label>
            <input
              id="project-name-input"
              type="text"
              value={values.name}
              onChange={(event) => {
                setValues((prev) => ({...prev, name: event.target.value}));
                if (errors.name) {
                  setErrors((prev) => ({...prev, name: undefined}));
                }
              }}
              placeholder="Например: Chrome Tools или book-mixa-4"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-[#8C2D19] dark:text-[#E58A76]">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="project-category-select"
                className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
              >
                Категория
              </label>
              <select
                id="project-category-select"
                value={values.category}
                onChange={(event) =>
                  setValues((prev) => ({...prev, category: event.target.value as ProjectCategory}))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
              >
                <option value="repository">Репозиторий</option>
                <option value="app">Приложение</option>
                <option value="tool">Инструмент</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="project-language-input"
                className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
              >
                Язык или стек
              </label>
              <input
                id="project-language-input"
                type="text"
                value={values.language}
                onChange={(event) =>
                  setValues((prev) => ({...prev, language: event.target.value}))
                }
                placeholder="TypeScript, HTML, Chrome App"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="project-repo-url-input"
              className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
            >
              URL репозитория GitHub
            </label>
            <input
              id="project-repo-url-input"
              type="url"
              value={values.repoUrl}
              onChange={(event) => {
                setValues((prev) => ({...prev, repoUrl: event.target.value}));
                if (errors.repoUrl || errors.links) {
                  setErrors((prev) => ({...prev, repoUrl: undefined, links: undefined}));
                }
              }}
              placeholder="https://github.com/MixalooD/project-name"
              className="font-mono mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-xs text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
            />
            {errors.repoUrl && (
              <p role="alert" className="mt-1 text-xs text-[#8C2D19] dark:text-[#E58A76]">
                {errors.repoUrl}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-app-url-input"
              className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
            >
              URL приложения / GitHub Pages
            </label>
            <input
              id="project-app-url-input"
              type="url"
              value={values.appUrl}
              onChange={(event) => {
                setValues((prev) => ({...prev, appUrl: event.target.value}));
                if (errors.appUrl || errors.links) {
                  setErrors((prev) => ({...prev, appUrl: undefined, links: undefined}));
                }
              }}
              placeholder="https://mixalood.github.io/project-name/"
              className="font-mono mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-xs text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
            />
            {errors.appUrl && (
              <p role="alert" className="mt-1 text-xs text-[#8C2D19] dark:text-[#E58A76]">
                {errors.appUrl}
              </p>
            )}
            {errors.links && (
              <p role="alert" className="mt-1 text-xs text-[#8C2D19] dark:text-[#E58A76]">
                {errors.links}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-description-input"
              className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
            >
              Краткое описание
            </label>
            <textarea
              id="project-description-input"
              rows={2}
              value={values.description}
              onChange={(event) =>
                setValues((prev) => ({...prev, description: event.target.value}))
              }
              placeholder="Что делает этот репозиторий или приложение"
              className="mt-1.5 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 py-2 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
            />
          </div>

          <div>
            <label
              htmlFor="project-notes-input"
              className="block text-xs font-medium text-[#4C3928] dark:text-[#D5C3AA]"
            >
              Личная заметка (необязательно)
            </label>
            <input
              id="project-notes-input"
              type="text"
              value={values.notes}
              onChange={(event) => setValues((prev) => ({...prev, notes: event.target.value}))}
              placeholder="Команды запуска, особенности деплоя"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#B8A17E] bg-[#F6EFE1] px-3 text-sm text-[#2B1F14] focus:border-[#8C2D19] focus:bg-[#FAF4E8] focus:outline-none dark:border-[#4D3E2E] dark:bg-[#17120E] dark:text-[#F2E7D2] dark:focus:border-[#D4A759]"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-[#DFCFAF] pt-4 dark:border-[#34291E]">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-[#A68B64] px-4 py-2 text-sm font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#5C4A36] dark:text-[#F2E7D2] dark:hover:bg-[#2E241C]"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
            >
              {editingItem ? 'Сохранить изменения' : 'Сохранить проект'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
