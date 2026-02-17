# Auth Routes Documentation

Base URL: `{{baseUrl}}/api/v1`
(e.g., `http://localhost:3333/api/v1`)

## 1. Sign In
**Method:** `POST`
**URL:** `/auth/sign-in`

**Body (JSON):**
```json
{
  "email": "user@example.com",
  "password": "secretpassword"
}
```

**Response:**
```json
{
  "type": "bearer",
  "token": "...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    ...
  }
}
```

## 2. Get Current User (Me)
**Method:** `GET`
**URL:** `/auth/me`

**Headers:**
- `Authorization`: `Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "User Name",
  ...
}
```

## 3. Sign Out
**Method:** `DELETE`
**URL:** `/auth/sign-out`

**Headers:**
- `Authorization`: `Bearer <token>`

**Response:**
```json
{
  "message": "token invalidated"
}
```
