# CatGo Project

Приложение в стиле Pokemon Go, но с котами. Пользователи фотографируют реальных котов через камеру устройства и получают карточки с информацией о коте (генерируется LLM).

## Структура проекта

```
/workspace
├── server/          # Node.js + Express + Prisma + PostgreSQL
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── config/
│   │   └── middleware/
│   └── prisma/
└── client/          # Android (Kotlin)
    └── app/
        └── src/main/
            ├── java/com/catgo/client/
            └── res/
```

## Технологии

### Backend
- Node.js (последняя версия)
- Express.js
- Prisma ORM
- PostgreSQL

### Frontend (Android)
- Kotlin
- CameraX для работы с камерой
- Retrofit для API запросов
- Glide для загрузки изображений
- Material Design (темная тема)

## Установка и запуск

### Backend

```bash
cd server
npm install
cp .env.example .env
# Отредактируйте .env с вашими настройками PostgreSQL
npx prisma migrate dev
npm run dev
```

### Frontend

1. Откройте проект в Android Studio
2. Синхронизируйте Gradle
3. Запустите на эмуляторе или устройстве

## API Endpoints

- `GET /api/cats` - Получить всех котов
- `GET /api/cats/:id` - Получить кота по ID
- `GET /api/cats/user/:userId` - Получить котов пользователя
- `POST /api/cats` - Создать запись о коте

## Функционал

1. **Главный экран** - кнопки "Catch a Cat" и "My Cats Gallery"
2. **Камера** - фотографирование котов с использованием CameraX
3. **Галерея** - просмотр пойманных котов в виде карточек

## Примечания

- Интеграция с LLM для генерации карточек будет добавлена позже
- AR-режим не реализован
- Социальные функции не реализованы
