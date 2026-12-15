# Glow Shelf

A shelf for viewing makeup products. Built with a Python (FastAPI) backend and a PostgreSQL database. A React frontend is planned.

## Requirements

- Python 3.10 or newer
- PostgreSQL 14 or newer
- Git

## Setup

### 1. Get the code

```
git clone <repo address>
cd glow_shelf
```

### 2. Create the database

```
createdb -U postgres glowshelf
psql -U postgres -d glowshelf -f Database/schema.sql
psql -U postgres -d glowshelf -f Database/seed.sql
```

### 3. Set up the backend

```
cd Backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Add your database password

Copy the example file, then open `.env` and replace `YOUR_PASSWORD` with your PostgreSQL password.

```
copy .env.example .env
```

### 5. Run the server

```
uvicorn main:app --reload
```

The API runs at http://localhost:8000. Interactive docs are at http://localhost:8000/docs.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Welcome message |
| GET | `/products` | List all lipsticks with brand, shade and price |

## Project structure

```
glow_shelf/
├── Backend/     FastAPI app
└── Database/    schema.sql and seed.sql
```