# FoodBridge
### 26-11-2026
---

<p>FoodBridge — сервис фудшеринга. Платформа, которая связывает заведения (например пекарни, кафе, рестораны) с излишками еды и благотворительные организации или волонтеров, готовых её забрать.</p>

<div align="center">
  <video src="https://github.com/user-attachments/assets/7194f853-9e26-4e4c-9902-081612a452b0" autoplay loop muted playsinline width="800"></video>
</div>

### Основные возможности ✿
✿ Выбор роли. Вы можете зарегистрироваться как `завдение`, которое размещает объявления о излишках еды, так и `получатель`, который отставляет заявки на объявления
<hr>
✿ Управление объявлениями. Реализация CRUD: создание, редактирование, закрытие и удаление предложенной еды/продуктов/изделий
<hr>
✿ Система заявок. Получатели оставляют заявки на выбранные объявления, заведения могут их либо подтвердить, либо отклонить
<hr>
✿ Безопасная аутентификация. jwt (access token) + refresh token в httpOnly cookie
<hr>
✿ Фильтрация. Динамическая фильтрация каталога по городам, категориям и типу предложения
<hr>

### Стек
#### frontend:
✿ React 18 + TypeScript
<br>
✿ vite
<br>
✿ ui-библиотека Ant Design
<br>
✿ React Router DOM
<br>
✿ axios
<br>
✿ архитектура - FSD (feature-sliced design)
<hr>

#### backend:
✿ Python 3.10+
<br>
✿ FastAPI
<br>
✿ SQLAlchemy 2.0 (orm)
<br>
✿ Pydantic
<br>
✿ PyJWT + Passlib/Bcrypt (аутентификация и хеширование)
<hr>

#### инфраструктура:
✿ PostgreSQL (бд)
<br>
✿ Docker + Docker Compose
<br>
✿ nginx
<hr>

## Запуск

### Через Docker:
#### 1 шаг - установить [Docker](https://docs.docker.com/get-docker/) (если еще нет) и [Docker Compose](https://docs.docker.com/compose/install/)

#### 2 шаг - склонировать репозиторий
```bash
git clone https://github.com/mylisadfran13/FoodBridge.git
cd FoodBridge
```

#### 3 шаг - настроить переменные окружения 
Скопируйте файл-шаблон (`.env.example`) и сгенерируйте секретный ключ для JWT.
```bash
cp .env.example .env
python3 -c "import secrets; print(secrets.token_urlsafe(64))"
```
Вставьте полученный ключ в файл .env в переменную SECRET_KEY.

#### 4 шаг - запустите проект
```bash
docker compose up --build -d
```
<hr>

#### Теперь проект доступен по ссылкам:
✿ frontend: http://localhost:8080
<br>
✿ backend API: http://localhost:8000/docs
<br>
✿ PostgreSQL: localhost:5432 (логин/пароль в .env)
<hr>

### Локально:
#### 1 шаг - бд
Убедитесь, что у вас установлен PostgreSQL, и создайте базу данных foodbridge.

#### 2 шаг - backend
```bash
cd api
python -m venv .venv
source .venv/bin/activate  # для Windows: .venv\Scripts\activate
pip install -r requirements.txt
```
Создайте файл api/.env на основе api/.env.example и укажите ваши данные для подключения к бд.
<br>
Запустите сервер:
```bash
uvicorn app.main:app --reload --port 8000
```

#### 3 шаг - frontend
```bash
cd web
npm install
npm run dev
```
Приложение будет доступно по адресу: http://localhost:5173