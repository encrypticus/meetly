# Meetly — AI Meeting Assistant

Веб-приложение для быстрого анализа стенограмм встреч. Вставьте текст расшифровки — получите краткое резюме и список согласованных задач.

---

## Стек технологий

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui v4** (base-ui primitives)
- **DeepSeek API** через OpenAI-compatible SDK
- **Zod** — валидация запросов и ответов AI
- **Vitest** + **React Testing Library** — тесты

---

## Требования для локального запуска

- Node.js ≥ 22.12
- npm ≥ 10
- API-ключ DeepSeek ([platform.deepseek.com](https://platform.deepseek.com/))

---

## Установка зависимостей

```bash
npm install
```

---

## Настройка окружения

Создайте файл `.env.local` в корне проекта (можно скопировать из `.env.example`):

```env
DEEPSEEK_API_KEY=your_api_key_here
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_TIMEOUT_MS=30000
```

> **Важно:** Не коммитьте `.env.local`. Файл добавлен в `.gitignore`.

---

## Запуск в development-режиме

```bash
npm run dev
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000).

---

## Запуск тестов

```bash
# Интерактивный режим (watch)
npm test

# Однократный запуск
npm run test:run
```

---

## Production-сборка

```bash
npm run build
npm start
```

---

## API Endpoint

### `POST /api/summarize`

**Запрос:**
```json
{
  "transcript": "Текст стенограммы встречи..."
}
```

**Успешный ответ (`200`):**
```json
{
  "success": true,
  "data": {
    "summary": "Краткое содержание встречи",
    "tasks": [
      {
        "id": "uuid",
        "description": "Описание задачи",
        "assignee": "Имя или null",
        "deadline": "Срок или null"
      }
    ]
  }
}
```

**Ошибка:**
```json
{
  "success": false,
  "error": {
    "code": "TIMEOUT",
    "message": "Анализ занял слишком много времени. Попробуйте ещё раз."
  }
}
```

**HTTP-статусы:**
| Статус | Причина |
|--------|---------|
| `200` | Успешный анализ |
| `400` | Пустой или некорректный ввод |
| `413` | Стенограмма превышает 30 000 символов |
| `429` | Превышен лимит запросов DeepSeek |
| `502` | Ошибка соединения с AI-провайдером |
| `504` | Таймаут запроса к AI |

---

## Архитектура

```
src/
├── app/
│   ├── api/summarize/route.ts   — POST /api/summarize
│   ├── layout.tsx               — Корневой layout (Geist, TooltipProvider)
│   └── page.tsx                 — Главная страница (useReducer state machine)
│
├── components/
│   ├── layout/                  — AppLayout, Sidebar и его части
│   ├── chat/                    — ChatContainer, ChatInput, сообщения, индикаторы
│   └── meeting/                 — MeetingResult, TaskList, ResultActions
│
├── lib/
│   ├── ai/
│   │   ├── ai-provider.ts       — interface AIProvider
│   │   ├── ai-service.ts        — AIService (делегирует провайдеру)
│   │   ├── providers/
│   │   │   └── deepseek.provider.ts  — DeepSeekProvider
│   │   ├── prompts/             — Системный промпт
│   │   └── schemas/             — Zod-схема ответа AI
│   ├── api/
│   │   ├── meeting-api.ts       — Клиентский fetch
│   │   └── request-schemas.ts   — Zod-схема запроса
│   ├── errors.ts                — AppError, коды ошибок
│   └── mock-data.ts             — Демо-записи для истории
│
└── types/meeting.ts             — Доменные типы, state machine types
```

### AI-интеграция

Вызовы к DeepSeek API происходят **только на сервере** через Next.js Route Handler:

```
Frontend → POST /api/summarize → AIService → DeepSeekProvider → DeepSeek API
                                                      ↓
                                              JSON parse + Zod validation
                                                      ↓
                                              MeetingAnalysis → Response
```

API-ключ хранится в переменных окружения и **никогда не попадает в клиентский bundle**.

Для смены AI-провайдера достаточно реализовать `interface AIProvider` и передать новый экземпляр в `AIService` — бизнес-логика не изменяется.

---

## Ограничения текущей версии

- История встреч демонстрационная: пункты в боковой панели открывают заранее подготовленные примеры и не сохраняются между сессиями.
- Разделы «Все задачи», «Избранное» и «Настройки» пока не реализованы и помечены как «Скоро».
- Приложение не загружает аудио и не делает транскрибацию: на вход принимается только текст встречи.
- Качество резюме и списка задач зависит от модели. Общие договорённости вроде даты релиза должны попадать в резюме, но модель иногда может ошибиться на неоднозначной стенограмме.
- Нет авторизации, базы данных и совместной работы: это локальный MVP для одного пользователя.
- Публичный деплой ещё не подключён, пока приложение запускается локально.

## Что можно улучшить

- Сохранять реальную историю встреч между сессиями.
- Добавить загрузку аудио и автоматическую расшифровку.
- Дать пользователю править резюме и задачи после анализа.
- Усилить проверку ответа модели на спорных формулировках, где решение встречи легко спутать с задачей.
- Подключить деплой и мониторинг ошибок API.

---

## Деплой

Приложение задеплоено на Vercel: **[ссылка добавляется после деплоя]**

При деплое добавьте переменные окружения (`DEEPSEEK_API_KEY`, `DEEPSEEK_MODEL`, `DEEPSEEK_TIMEOUT_MS`) в настройках проекта Vercel.
