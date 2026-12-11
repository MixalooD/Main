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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#121215]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="project-form-title"
              className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {editingItem ? `Редактировать «${editingItem.name}»` : 'Добавить проект в хаб'}
            </h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Закрепите новый репозиторий GitHub или веб-приложение для быстрого запуска в Chrome.
            </p>
          </div>
          <button
            type="button"
            aria-label="Закрыть форму проекта"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="project-name-input"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
              className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="project-category-select"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Категория
              </label>
              <select
                id="project-category-select"
                value={values.category}
                onChange={(event) =>
                  setValues((prev) => ({...prev, category: event.target.value as ProjectCategory}))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <option value="repository">Репозиторий</option>
                <option value="app">Приложение</option>
                <option value="tool">Инструмент</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="project-language-input"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                placeholder="TypeScript, Chrome App, HTML"
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="project-repo-url-input"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
              className="font-mono mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-xs text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {errors.repoUrl && (
              <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.repoUrl}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-app-url-input"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
              className="font-mono mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-xs text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {errors.appUrl && (
              <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.appUrl}
              </p>
            )}
            {errors.links && (
              <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.links}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-description-input"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div>
            <label
              htmlFor="project-notes-input"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              Личная заметка (необязательно)
            </label>
            <input
              id="project-notes-input"
              type="text"
              value={values.notes}
              onChange={(event) => setValues((prev) => ({...prev, notes: event.target.value}))}
              placeholder="Команды запуска, особенности деплоя"
              className="mt-1.5 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              {editingItem ? 'Сохранить изменения' : 'Сохранить проект'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
