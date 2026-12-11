# MixalooD Hub — Главная страница репозиториев и приложений

Единая главная страница для публичных репозиториев и веб-приложений [MixalooD](https://github.com/MixalooD), оформленная в рыцарской пергаментно-геральдической эстетике в духе **Полки XVII–XVIII веков** (`book-mixa-3`).

## Публичные репозитории (5)

| Проект | Описание | GitHub | GitHub Pages |
| --- | --- | --- | --- |
| **book-mixa-3** | Полка XVII–XVIII веков — электронная библиотека | https://github.com/MixalooD/book-mixa-3 | https://mixalood.github.io/book-mixa-3/ |
| **-** | ИРЛ лекции | https://github.com/MixalooD/- | https://mixalood.github.io/-/ |
| **RP** | Русская фонетика | https://github.com/MixalooD/RP | https://mixalood.github.io/RP/ |
| **HRL** | Веб-проект HRL | https://github.com/MixalooD/HRL | https://mixalood.github.io/HRL/ |
| **SSL** | Веб-инструменты SSL | https://github.com/MixalooD/SSL | https://mixalood.github.io/SSL/ |

## Как включить GitHub Pages (чтобы сайт и установка в Chrome работали)

1. Откройте в репозитории вкладку **Settings → Pages**.
2. В разделе **Build and deployment → Source** выберите **GitHub Actions** (вместо `Deploy from a branch`).
3. После push в `main` workflow `.github/workflows/deploy.yml` соберёт `dist/` с относительными путями (`base: "./"`), относительным PWA-манифестом и Service Worker.
4. Откройте готовую ссылку `https://mixalood.github.io/<имя-репозитория>/` в отдельной вкладке Chrome — кнопка **«Установить в Chrome»** и иконка установки в адресной строке станут активными.
