# Мастерская Деда Мороза: сервер API и справочник 🎄

Здесь всё, что нужно для лабораторной: как запустить сервер, какие у него запросы, ссылки на документацию и небольшие примеры кода.

Примеры в разделе 5 нарочно про другие темы (товары, книги, авторы). Готового решения здесь нет: примеры нужно понять и применить к своим подаркам и получателям.

## Содержание

1. [Запуск сервера](#1-запуск-сервера)
2. [Данные](#2-данные)
3. [Запросы API](#3-запросы-api)
4. [Документация](#4-документация)
5. [Примеры кода](#5-примеры-кода)

---

## 1. Запуск сервера

Нужен Node.js 18 или новее (`node -v`).

```bash
cd backend
npm install     # один раз
npm start       # сервер: http://localhost:3000
```

При первом запуске сервер сам создаёт базу `database.db` и заполняет её: 20 получателей (студенты группы web-26-1) и 12 подарков.

| Команда | Что делает |
|---|---|
| `npm start` | запуск сервера |
| `npm run dev` | запуск с перезапуском при изменении файлов сервера |
| `npm run seed` | **очистить базу** и заново заполнить стартовыми данными |

### Настройки сервера (`.env`)

Файл `.env` не обязателен. Если нужно поменять порт, скопируйте `.env.example` в `.env` и измените значения:

```
PORT=3000
DB_FILE=database.db
```

### Адрес сервера в вашем React-приложении

В корне React-проекта (рядом с `package.json`) создайте файл `.env`:

```
VITE_API_URL=http://localhost:3000
```

- В коде адрес берётся так: `import.meta.env.VITE_API_URL`.
- В браузер попадают только переменные, которые начинаются с `VITE_`.
- После изменения `.env` перезапустите `npm run dev`.
- `.env` добавьте в `.gitignore`, а в репозиторий положите `.env.example` с тем же именем переменной.

### CORS

CORS на сервере открыт для любого источника (origin): в `server.js` подключён пакет `cors` (`app.use(cors())`, пакет указан в `package.json`). Сервер отвечает заголовком `Access-Control-Allow-Origin: *`, поэтому запросы можно отправлять с любого адреса, в том числе с `http://localhost:5173`. Разрешены все методы (`GET`, `HEAD`, `POST`, `PUT`, `PATCH`, `DELETE`) и нужные заголовки, включая `Content-Type`. Предварительные запросы браузера (`OPTIONS`, preflight) перед `PUT`, `PATCH` и `DELETE` сервер обрабатывает сам. Ничего настраивать не нужно.

---

## 2. Данные

### Получатель

| Поле | Тип | Обязательное | Пример |
|---|---|---|---|
| `id` | число | выдаёт сервер | `1` |
| `name` | строка, имя | да | `"Галлямов Эмиль Фанисович"` |
| `city` | строка, город | да | `"Казань"` |
| `wish` | строка, о чём мечтает | нет (по умолчанию `""`) | `"о санках"` |

### Подарок

| Поле | Тип | Обязательное | Пример |
|---|---|---|---|
| `id` | число | выдаёт сервер | `1` |
| `title` | строка, название | да | `"Санки «Вихрь»"` |
| `description` | строка, описание | нет (по умолчанию `""`) | `"Красные, со спинкой"` |
| `status` | `"в работе"` или `"упакован"` | да | `"в работе"` |
| `recipientId` | число, `id` получателя | да | `1` |

**Важно:** при удалении получателя сервер удаляет и **все его подарки**.

---

## 3. Запросы API

Все адреса указаны от `http://localhost:3000`. Тело запроса и ответ в формате JSON. Для `POST` и `PUT` нужен заголовок `Content-Type: application/json`.

### Сводка

| Метод | Адрес | Что делает | Тело запроса | Ответ |
|---|---|---|---|---|
| GET | `/recipients` | список получателей | — | массив получателей |
| GET | `/recipients/:id` | один получатель | — | получатель |
| POST | `/recipients` | создать получателя | `{ name, city, wish }` | созданный получатель, `201` |
| PUT | `/recipients/:id` | изменить получателя | `{ name, city, wish }` | изменённый получатель |
| DELETE | `/recipients/:id` | удалить получателя **и его подарки** | — | `{ message, id, deletedGifts }` |
| GET | `/gifts` | все подарки | — | массив подарков |
| GET | `/gifts?recipientId=1` | подарки одного получателя | — | массив подарков |
| GET | `/gifts/:id` | один подарок | — | подарок |
| POST | `/gifts` | создать подарок | `{ title, description, status, recipientId }` | созданный подарок, `201` |
| PUT | `/gifts/:id` | изменить подарок | `{ title, description, status, recipientId }` | изменённый подарок |
| DELETE | `/gifts/:id` | удалить подарок | — | `{ message, id }` |

### Получатели

**GET `/recipients`**

```json
[
  { "id": 1, "name": "Галлямов Эмиль Фанисович", "city": "Казань", "wish": "о санках" },
  { "id": 2, "name": "Давлетбаева Аделина Филусовна", "city": "Елабуга", "wish": "научиться рисовать" }
]
```

**GET `/recipients/1`**

```json
{ "id": 1, "name": "Галлямов Эмиль Фанисович", "city": "Казань", "wish": "о санках" }
```

**POST `/recipients`**

Тело запроса:
```json
{ "name": "Снегурочка", "city": "Кострома", "wish": "о новом кокошнике" }
```
Ответ `201`:
```json
{ "id": 21, "name": "Снегурочка", "city": "Кострома", "wish": "о новом кокошнике" }
```

**PUT `/recipients/21`**: тело такое же, как у `POST`, все поля передаются целиком. Ответ: изменённый получатель.

**DELETE `/recipients/6`**

```json
{ "message": "Получатель удалён", "id": 6, "deletedGifts": 2 }
```

### Подарки

**GET `/gifts`**

```json
[
  {
    "id": 1,
    "title": "Санки «Вихрь»",
    "description": "Красные, со спинкой и ремнём",
    "status": "в работе",
    "recipientId": 1
  },
  {
    "id": 2,
    "title": "Варежки с оленями",
    "description": "Шерстяные, ручная вязка",
    "status": "упакован",
    "recipientId": 1
  }
]
```

В подарке есть только `recipientId`. Имя получателя сервер не присылает: его нужно найти в списке получателей.

**GET `/gifts?recipientId=1`**: те же поля, но только подарки получателя с `id = 1`. Если подарков нет, приходит пустой массив `[]`.

**GET `/gifts/1`**

```json
{ "id": 1, "title": "Санки «Вихрь»", "description": "Красные, со спинкой и ремнём", "status": "в работе", "recipientId": 1 }
```

**POST `/gifts`**

Тело запроса (`recipientId` передаётся **числом**):
```json
{ "title": "Ёлочная гирлянда", "description": "10 метров", "status": "в работе", "recipientId": 2 }
```
Ответ `201`:
```json
{ "id": 13, "title": "Ёлочная гирлянда", "description": "10 метров", "status": "в работе", "recipientId": 2 }
```

**PUT `/gifts/13`**: тело такое же, как у `POST`. Ответ: изменённый подарок.

**DELETE `/gifts/13`**

```json
{ "message": "Подарок удалён", "id": 13 }
```

### Что сервер проверяет сам

Если обязательное поле пустое, сервер вернёт `400` и ничего не сохранит:

```json
{ "error": "Не заполнены обязательные поля", "fields": { "title": "Название обязательно" } }
```

Если `id` не найден, сервер вернёт `404`: `{ "error": "Подарок не найден" }`.

В этой работе обрабатывать ошибки сервера в React **не нужно**: пустые поля должна останавливать ваша форма ещё до отправки.

### Проверить сервер без React

Откройте в браузере `http://localhost:3000/gifts`. Для `POST`, `PUT` и `DELETE` можно использовать Postman, Thunder Client или `curl`:

```bash
curl -X POST http://localhost:3000/recipients -H "Content-Type: application/json" -d "{\"name\":\"Тест\",\"city\":\"Казань\"}"
```

---

## 4. Документация

### Vite и проект

- [Vite: создание проекта](https://vite.dev/guide/) (`npm create vite@latest`, шаблон React)
- [Vite: переменные окружения и `.env`](https://vite.dev/guide/env-and-mode)

### React Router (импорт из `"react-router"`)

- [Установка и режим данных (Data mode)](https://reactrouter.com/start/data/installation): `createBrowserRouter` и `RouterProvider`
- [Маршруты: вложенные маршруты, `index`, `Outlet`](https://reactrouter.com/start/data/routing)
- [Переходы: `Link`, `NavLink`, `useNavigate`](https://reactrouter.com/start/data/navigating)
- [`createBrowserRouter`](https://reactrouter.com/api/data-routers/createBrowserRouter)
- [`Outlet`](https://reactrouter.com/api/components/Outlet)
- [`Link`](https://reactrouter.com/api/components/Link) · [`NavLink`](https://reactrouter.com/api/components/NavLink) · [`Navigate`](https://reactrouter.com/api/components/Navigate)
- [`useParams`](https://reactrouter.com/api/hooks/useParams) · [`useNavigate`](https://reactrouter.com/api/hooks/useNavigate)

### React

- [`useState`](https://react.dev/reference/react/useState) · [`useEffect`](https://react.dev/reference/react/useEffect)
- [`createContext`](https://react.dev/reference/react/createContext) · [`useContext`](https://react.dev/reference/react/useContext)
- [Передача данных глубоко через Context](https://react.dev/learn/passing-data-deeply-with-context)
- [Списки и `key`](https://react.dev/learn/rendering-lists)
- [`<input>`](https://react.dev/reference/react-dom/components/input) · [`<select>`](https://react.dev/reference/react-dom/components/select) · [`<textarea>`](https://react.dev/reference/react-dom/components/textarea)

### Браузер (MDN)

- [Fetch API: как пользоваться](https://developer.mozilla.org/ru/docs/Web/API/Fetch_API/Using_Fetch)
- [`JSON.stringify`](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
- [`window.confirm`](https://developer.mozilla.org/ru/docs/Web/API/Window/confirm)
- [`localStorage`](https://developer.mozilla.org/ru/docs/Web/API/Window/localStorage)
- [`String.prototype.trim`](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/String/trim)

---

## 5. Примеры кода

Примеры маленькие и про другие темы. Переносите идею, а не код целиком.

### 5.1. Запрос с телом: POST и PUT

Пример из магазина: функция создаёт товар. Для `PUT` меняются только метод и адрес (`/products/${id}`).

```js
const API_URL = import.meta.env.VITE_API_URL;

export function createProduct(product) {
  return fetch(`${API_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }).then((res) => res.json());
}
```

- Без заголовка `Content-Type` сервер не поймёт, что пришёл JSON, и тело будет пустым.
- `body` должен быть строкой, поэтому объект передаётся через `JSON.stringify`.
- Для `GET` и `DELETE` тело не нужно: `fetch(url)` и `fetch(url, { method: "DELETE" })`.

### 5.2. Загрузка данных: индикатор и пустой список

Пример: список книг.

```jsx
const [books, setBooks] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  getBooks()
    .then(setBooks)
    .finally(() => setLoading(false));
}, []);

if (loading) return <div className="loader">Загрузка...</div>;
if (books.length === 0) return <div className="empty">Книг пока нет</div>;
```

- Пустой массив зависимостей `[]`: запрос выполняется один раз, когда компонент появился на странице.
- Если запрос зависит от `id` из адреса, укажите его в зависимостях: `[id]`.
- Не пишите `async` прямо у функции внутри `useEffect`, используйте `.then` (или объявите `async`-функцию внутри и вызовите её).
- Пока идёт загрузка, данных ещё нет (например, `book` равен `null`). Функции, которые читают `book.title`, объявляйте **после** `if (loading) return ...` или пишите `book?.title`. Иначе React Compiler из шаблона Vite может вызвать ошибку «Cannot read properties of null».

### 5.3. `<select>` из массива с сервера

Пример: у книги есть автор, автор выбирается из списка.

```jsx
const [authorId, setAuthorId] = useState("");

<select value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
  <option value="">— выберите автора —</option>
  {authors.map((author) => (
    <option key={author.id} value={author.id}>
      {author.fullName}
    </option>
  ))}
</select>
```

- Значение `<select>` всегда **строка**. Перед отправкой на сервер переведите его в число: `Number(authorId)`.
- Пустой вариант с `value=""` нужен для проверки: если выбран он, значит, автор не выбран.
- Если форма открыта для редактирования, начальное значение берётся из объекта: `String(book.authorId)`.
- Для списка, который не приходит с сервера, используется обычный массив: `["новинка", "в продаже"].map(...)`.
- Найти автора по `id` в массиве: `authors.find((a) => a.id === book.authorId)`.

### 5.4. Проверка формы: пустые поля

Пример: форма категории товаров с одним обязательным полем.

```jsx
const [name, setName] = useState("");
const [error, setError] = useState("");

function handleSubmit(e) {
  e.preventDefault();
  if (name.trim() === "") {
    setError("Введите название категории");
    return; // запрос не отправляется
  }
  setError("");
  // ...отправка на сервер
}

<form onSubmit={handleSubmit}>
  <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
  {error && <span className="field-error">{error}</span>}
  <button className="btn btn--primary">Сохранить</button>
</form>
```

- `trim()` убирает пробелы по краям, поэтому строка из одних пробелов тоже считается пустой.
- Если полей несколько, удобно хранить ошибки в одном объекте: `{ name: "...", price: "..." }`.

### 5.5. Подтверждение удаления

```js
if (window.confirm("Удалить категорию «Игрушки»?")) {
  // пользователь нажал «ОК»: удаляем
}
// «Отмена»: confirm вернул false, ничего не делаем
```

Документация: [MDN: window.confirm](https://developer.mozilla.org/ru/docs/Web/API/Window/confirm).

### 5.6. Context: общее значение для всего приложения

Пример: язык интерфейса (`"ru"` или `"en"`), который запоминается в `localStorage`. Обычно контекст и провайдер кладут в отдельные файлы.

```jsx
// LanguageContext.js
import { createContext } from "react";
export const LanguageContext = createContext(null);
```

```jsx
// LanguageProvider.jsx
import { useEffect, useState } from "react";
import { LanguageContext } from "./LanguageContext";

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("language") || "ru");

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
```

```jsx
// main.jsx: оборачиваем приложение
<LanguageProvider>
  <RouterProvider router={router} />
</LanguageProvider>

// любой компонент внутри
const { language, setLanguage } = useContext(LanguageContext);
```

- Функция внутри `useState(() => ...)` выполняется один раз: значение из `localStorage` читается только при первом рендере.
- Компонент, который использует `useContext`, должен находиться **внутри** провайдера.

### 5.7. Маршруты, `Layout`, 404, параметры адреса

Здесь примеров кода нет: всё есть в документации React Router (раздел 4).

- Общий каркас страницы: [вложенные маршруты и `Outlet`](https://reactrouter.com/start/data/routing#nested-routes).
- Переход с `/` на другую страницу: [`index`-маршрут](https://reactrouter.com/start/data/routing#index-routes) + [`Navigate`](https://reactrouter.com/api/components/Navigate).
- Страница 404: маршрут с `path: "*"`.
- `id` из адреса `/books/5`: [`useParams`](https://reactrouter.com/api/hooks/useParams).
- Переход после сохранения формы: [`useNavigate`](https://reactrouter.com/api/hooks/useNavigate).
