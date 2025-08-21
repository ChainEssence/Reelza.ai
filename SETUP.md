# 🚀 Полная инструкция по настройке и деплою

## Шаг 1: Установка необходимых инструментов

### Git
1. Скачайте Git: https://git-scm.com/download/win
2. Запустите установщик
3. Оставьте все настройки по умолчанию
4. Перезапустите компьютер после установки

### Node.js (уже установлен у вас)
✅ Node.js v22.18.0 установлен

## Шаг 2: Инициализация Git репозитория

Откройте PowerShell в папке проекта и выполните:

```powershell
# Инициализация Git репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Reelza.ai high-converting landing page"

# Создание main ветки
git branch -M main
```

## Шаг 3: Создание GitHub репозитория

1. Зайдите на https://github.com
2. Нажмите зеленую кнопку "New" (или "New repository")
3. Заполните форму:
   - **Repository name**: `reelza-ai`
   - **Description**: `High-converting landing page for Reelza.ai - React + Tailwind`
   - **Visibility**: Public (или Private, если хотите)
   - **НЕ ДОБАВЛЯЙТЕ**: README, .gitignore, license (они уже созданы)
4. Нажмите "Create repository"

## Шаг 4: Подключение к GitHub

Скопируйте URL вашего репозитория (будет выглядеть как: `https://github.com/YOUR_USERNAME/reelza-ai.git`)

```powershell
# Подключение к GitHub (замените YOUR_USERNAME на ваш логин)
git remote add origin https://github.com/YOUR_USERNAME/reelza-ai.git

# Загрузка кода на GitHub
git push -u origin main
```

## Шаг 5: Деплой на Vercel

### Метод 1: Через веб-интерфейс (проще)

1. Зайдите на https://vercel.com
2. Нажмите "Sign Up" → "Continue with GitHub"
3. Авторизуйтесь через GitHub
4. Нажмите "New Project"
5. Найдите репозиторий `reelza-ai` → "Import"
6. Vercel автоматически определит настройки:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
7. Нажмите "Deploy"

### Метод 2: Через командную строку

```powershell
# Установка Vercel CLI
npm install -g vercel

# Логин в Vercel
vercel login

# Деплой проекта
vercel

# Следуйте инструкциям в терминале
```

## Шаг 6: Результат

После успешного деплоя вы получите:

- **GitHub репозиторий**: `https://github.com/YOUR_USERNAME/reelza-ai`
- **Vercel URL**: `https://reelza-ai-xxx.vercel.app`
- **Автоматические деплои**: каждый push в main → обновление сайта

## Шаг 7: Настройка кастомного домена (опционально)

1. В Vercel панели → Settings → Domains
2. Добавьте ваш домен
3. Настройте DNS записи у регистратора домена

## Быстрые команды для обновлений

После первоначальной настройки используйте:

```powershell
# Для обновления сайта
git add .
git commit -m "Описание изменений"
git push
```

Или просто запустите `deploy.bat`

## Полезные ссылки

- **Ваш проект**: `C:\Users\TechCare\Desktop\Reelza.ai`
- **Git**: https://git-scm.com/download/win
- **GitHub**: https://github.com
- **Vercel**: https://vercel.com
- **Документация Vercel**: https://vercel.com/docs

## Поддержка

Если что-то не работает:
1. Проверьте, что Git и Node.js установлены: `git --version` и `node --version`
2. Убедитесь, что вы в правильной папке проекта
3. Перезапустите PowerShell после установки Git

## 🎉 Готово!

После выполнения всех шагов у вас будет:
✅ Код на GitHub  
✅ Автоматический деплой на Vercel  
✅ Высококонверсионный сайт в продакшене  
✅ Простой процесс обновлений
