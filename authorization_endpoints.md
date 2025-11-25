# Authorization Module Endpoints

## 1. Endpoints Overview

| Endpoint                      | Method | Description                |
|-------------------------------|--------|---------------------------|
| `/api/auth/registration`      | POST   | Реєстрація нового користувача|
| `/api/auth/login`             | POST   | Авторизація користувача    |


## 2. Request Structure

### Sign Up (`/api/auth/registration`)

| Field    | Type   | Required | Validation / Notes |
|----------|--------|----------|------------------|
| email    | string | yes      | Must match regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| name     | string | yes      | Minimum 2 characters |
| password | string | yes      | Minimum 8 characters, must include letters |
| avatar   | file   | no       | Allowed formats: jpg, jpeg, png, gif, webp |

**Content-Type:** `multipart/form-data` or JSON

### Sign In (`/api/auth/login`)

| Field    | Type   | Required | Validation / Notes |
|----------|--------|----------|------------------|
| email    | string | yes      | Must match regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| password | string | yes      | Minimum 8 characters, must include letters |

**Content-Type:** `application/json`

---

## 3. Response Structure

### Sign Up (`/api/auth/registration`)

| Status Code | Response Body | Notes / Examples |
|-------------|---------------|-----------------|
| 201 Created | `{ "access_token": "string" }` | Успішна реєстрація |
| 400 Bad Request | `{ "errors": ["Invalid email", "Invalid password", "Invalid username", "Invalid avatar"] }` | Помилки валідації |
| 409 Conflict | `{ "error": "A user with this email is already registered" }` | Користувач вже існує |
| 500 Internal Server Error | `{ "error": "Internal server error" }` | Загальна помилка сервера |

### Sign In (`/api/auth/login`)

| Status Code | Response Body | Notes / Examples |
|-------------|---------------|-----------------|
| 200 OK      | `{ "access_token": "string" }` | Успішний логін |
| 400 Bad Request | `{ "errors": ["Invalid email", "Invalid password"] }` | Помилки валідації |
| 401 Unauthorized | `{ "error": "User is not authorized" }` | Невірні email або пароль |
| 500 Internal Server Error | `{ "error": "Internal server error" }` | Загальна помилка сервера |


## 4. Status Codes Summary

| Endpoint                     | Status Codes      |
|------------------------------|-------------------|
| `/api/auth/registration`     | 201, 400, 409, 500|
| `/api/auth/login`            | 200, 400, 401, 500|