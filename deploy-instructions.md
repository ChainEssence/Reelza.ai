# Инструкции по деплою

## 1. Установите Git (если не установлен)
- Скачайте с https://git-scm.com/download/win
- Установите с настройками по умолчанию
- Перезапустите PowerShell

## 2. Инициализируйте Git репозиторий

```bash
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Reelza.ai landing page"

# Создание main ветки
git branch -M main
```

## 3. Создайте репозиторий на GitHub

1. Перейдите на https://github.com
2. Нажмите "New repository"
3. Название: `reelza-ai`
4. Описание: `High-converting landing page for Reelza.ai`
5. Оставьте публичным или сделайте приватным
6. НЕ добавляйте README, .gitignore, license (уже есть)
7. Нажмите "Create repository"

## 4. Подключите локальный репозиторий к GitHub

```bash
# Замените YOUR_USERNAME на ваш GitHub username
git remote add origin https://github.com/YOUR_USERNAME/reelza-ai.git

# Загрузите код на GitHub
git push -u origin main
```

## 5. Деплой на Vercel

### Вариант A: Через GitHub (рекомендуется)
1. Перейдите на https://vercel.com
2. Войдите через GitHub аккаунт
3. Нажмите "New Project"
4. Выберите репозиторий `reelza-ai`
5. Vercel автоматически определит настройки
6. Нажмите "Deploy"

### Вариант B: Через Vercel CLI
```bash
# Установите Vercel CLI
npm i -g vercel

# Деплой
vercel

# Следуйте инструкциям:
# - Link to existing project? No
# - What's your project's name? reelza-ai
# - In which directory is your code located? ./
# - Auto-detect project settings? Yes
```

## 6. Настройка домена (опционально)

После деплоя:
1. В Vercel панели перейдите в Settings → Domains
2. Добавьте свой домен
3. Настройте DNS записи у вашего провайдера

## 7. Автоматические деплои

После подключения GitHub к Vercel:
- Каждый push в main ветку = автоматический деплой
- Pull requests = preview деплои
- Rollback через Vercel панель

## Полезные команды

```bash
# Проверить статус
git status

# Добавить изменения
git add .
git commit -m "Update: описание изменений"
git push

# Создать новую ветку для фичи
git checkout -b feature/new-feature
git push -u origin feature/new-feature
```

## Готово! 🎉

Ваш сайт будет доступен по адресу:
- Vercel URL: `https://reelza-ai.vercel.app`
- Кастомный домен: `https://yourdomain.com`
