# Каталог вебінарів (Лабораторна робота № 7 — Варіант 10)

Статичний вебзастосунок «Каталог вебінарів» із пошуком та **фільтрацією за тематикою** (індивідуальний Варіант 10) для дисципліни «WEB-програмування» (ЧДТУ, кафедра комп’ютерних наук та системного аналізу).

Автор: Комісієнко Данііл Вікторович, група КН-2401  
Цільовий репозиторій GitHub: `https://github.com/Komisiienko-Daniil/web-lab7-webinars`

## Основні можливості

- 9 навчальних вебінарів у 5 тематичних напрямах (`Frontend`, `Backend`, `DevOps`, `Бази даних`, `Кібербезпека`).
- Пошук без урахування регістру та зайвих пробілів (за назвою, спікером, тематикою, рівнем і форматом).
- **Додаткова функція Варіанту 10:** динамічний фільтр за тематикою (`select`), який комбінується з текстовим пошуком, а також кнопка скидання фільтрів.
- Безпечний рендеринг DOM (`document.createElement`, `textContent`, `replaceChildren` без `innerHTML`).
- Відносні шляхи (`./style.css`, `./app.js`) для сумісності з підкаталогами GitHub Pages.
- 9 автоматизованих модульних тестів на вбудованому раннері `node:test` (вимога методички — не менше 4).
- Автоматизований CI/CD workflow для GitHub Actions та двоетапний (multi-stage) `Dockerfile` (Node.js 22 → Nginx Alpine).

## Структура проєкту

```text
webinars-catalog-v10/
├── .github/
│   └── workflows/
│       └── ci-cd.yml        # Конвеєр CI/CD (тести, збірка, артефакти, GitHub Pages)
├── src/
│   ├── app.js               # Логіка інтерфейсу та безпечний рендеринг карток
│   ├── catalog.js           # Дані вебінарів, getTopics(), filterWebinars(), formatDateUk()
│   ├── index.html           # Семантична розмітка з відносними посиланнями
│   └── style.css            # Адаптивні стилі (CSS Grid, змінні)
├── test/
│   └── catalog.test.js      # 9 модульних тестів (node:test + node:assert/strict)
├── .dockerignore            # Виключення зайвих файлів із контексту Docker
├── .gitignore               # Виключення node_modules/, dist/, .env
├── build.mjs                # Скрипт очищення й копіювання статичних файлів у dist/
├── Dockerfile               # Двоетапна збірка: node:22-alpine -> nginx:alpine
├── package.json             # Конфігурація ESM та npm-скриптів
├── package-lock.json        # Lock-файл (lockfileVersion: 3, без зовнішніх залежностей)
└── README.md                # Документація українською мовою
```

## Необхідні залежності та середовище

- **Node.js** версії 22 LTS або новішої сумісної LTS-версії (з убудованим `node:test` та `node:fs/promises`)
- **npm** (постачається разом із Node.js)
- **Git** (для версіонування, гілок і pull request)
- **Docker Engine** або **Docker Desktop** (для контейнеризації)

Проєкт **не має зовнішніх npm-залежностей**, тому не потребує завантаження сторонніх пакетів для тестів або збирання.

## Команди встановлення, запуску та перевірки

Виконуйте команди в корені директорії `webinars-catalog-v10`:

```bash
# 1. За потреби актуалізувати package-lock.json під локальну версію npm
npm install --package-lock-only

# 2. Відтворюване встановлення залежностей
npm ci

# 3. Запуск автоматизованих тестів (очікується 9/9 passed, код завершення 0)
npm test

# 4. Збирання статичного артефакту dist/
npm run build

# 5. Локальний перегляд готової збірки (потрібен доступ до мережі для npx serve)
npx --yes serve dist
```

Відкрийте у браузері URL, виведений у терміналі, та перевірте:
- порожній пошук і «Усі тематики» — відображаються 9 вебінарів;
- пошук `DOCKER` (або `  docker  `) — 1 вебінар про multi-stage builds;
- фільтр за тематикою `DevOps` — 2 вебінари;
- комбінацію `sql` + `Бази даних` (2 записи) та `sql` + `Frontend` (0 записів, повідомлення про відсутність результатів);
- кнопку «Скинути фільтри».

## Робота з Git, GitHub Actions та GitHub Pages

```bash
# Ініціалізація репозиторію та перший коміт
git init -b main
git add .
git commit -m "Initial webinars catalog (variant 10) and tests"
git remote add origin https://github.com/Komisiienko-Daniil/web-lab7-webinars.git
git push -u origin main

# Гілка для перевірки PR-конвеєра
git switch -c feature/ci-cd
git push -u origin feature/ci-cd
```

1. У GitHub перейдіть у **Settings → Pages → Build and deployment** та оберіть **Source: GitHub Actions**.
2. Створіть pull request із гілки `feature/ci-cd` (або іншої робочої гілки) у `main` — виконається job `build`, створяться артефакти `webinars-dist` і `github-pages`, а job `deploy` буде пропущено.
3. Після злиття у `main` (подія `push`) запуститься послідовність `build → deploy` із публікацією на GitHub Pages.
4. Якщо GitHub Pages недоступний через політику облікового запису, завантажте артефакт `webinars-dist` зі сторінки запуску Actions або тимчасово вилучіть job `deploy` та крок `actions/upload-pages-artifact@v3`.

## Негативний тест і rollback

```bash
git switch main
git pull
git switch -c feature/failed-test
# У файлі test/catalog.test.js змініть очікуване значення 9 на 99 у першому тесті
git add test/catalog.test.js
git commit -m "Test CI failure on broken assertion"
git push -u origin feature/failed-test
```

Створіть PR і переконайтеся, що workflow завершується статусом **failed** на кроці `npm test`, а збирання та розгортання блокуються. Після фіксації скріншота відновіть значення `9`, зробіть коміт і повторіть `git push`, щоб перевірити перехід CI у **success**. Не зливайте зламану гілку у `main`. Для демонстрації відкату (`rollback`) у `main` використовуйте `git revert <commit-hash>` для власного тестового коміту.

## Контейнеризація Docker

```bash
# Побудова образу (під час build автоматично запускаються npm test && npm run build)
docker build -t webinars-catalog:1.0 .

# Запуск контейнера з прив'язкою лише до локального інтерфейсу
docker run --rm -d --name webinars -p 127.0.0.1:8080:80 webinars-catalog:1.0

# Перевірка стану, журналів та HTTP-відповіді
docker ps
docker logs webinars
curl -i http://localhost:8080

# Зупинка та автоматичне вилучення контейнера (--rm)
docker stop webinars
```

Перевірте роботу інтерфейсу, пошуку й фільтрації за тематикою у браузері за адресою `http://localhost:8080`.
