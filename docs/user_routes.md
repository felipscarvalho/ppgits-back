# User Routes Documentation

Base URL: `{{baseUrl}}/api/v1`
(e.g., `http://localhost:3333/api/v1`)

**Note:** All user routes require authentication. Include the Bearer token in the Authorization header.

**Headers (for all routes):**

- `Authorization`: `Bearer <token>`

---

## 1. List Users (Index)

**Method:** `GET`
**URL:** `/users`

**Query Parameters (optional):**

- `page`: Page number (default: 1)
- `perPage`: Items per page (default: 20)

**Example:** `/users?page=1&perPage=20`

**Response:**

```json
{
  "meta": {
    "total": 100,
    "per_page": 20,
    "current_page": 1,
    "last_page": 5
  },
  "data": [
    {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "5511999999999",
      "internalCode": "EMP001",
      "gender": "M",
      "dob": "1990-01-15T00:00:00.000Z",
      "status": true,
      "cpf": "123.456.789-00",
      "rg": "12.345.678-9",
      "pisPasep": "123.45678.90-1",
      "salary": 5000.0,
      "ctps": "1234567",
      "maritalStatus": "single",
      "employerId": 1,
      "registrationType": "CLT",
      "registrationValue": "REG001",
      "address": {
        "id": 1,
        "city": "São Paulo",
        "state": "SP",
        "street": "Rua Exemplo",
        "neighborhood": "Centro",
        "complement": "Apto 101",
        "postalCode": "01234567",
        "number": 123
      },
      "userRoles": [
        {
          "id": 1,
          "userId": 1,
          "roleId": 2
        }
      ],
      "userJobs": [
        {
          "id": 1,
          "userId": 1,
          "jobId": 3
        }
      ]
    }
  ]
}
```

---

## 2. Create User

**Method:** `POST`
**URL:** `/users`

**Body (JSON):**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "phone": "5511999999999",
  "internalCode": "EMP001",
  "gender": "M",
  "dob": "1990-01-15T00:00:00.000Z",
  "status": true,
  "cpf": "123.456.789-00",
  "rg": "12.345.678-9",
  "pisPasep": "123.45678.90-1",
  "salary": 5000.0,
  "ctps": "1234567",
  "maritalStatus": "single",
  "employerId": 1,
  "registrationType": "CLT",
  "registrationValue": "REG001",
  "address": {
    "city": "São Paulo",
    "state": "SP",
    "street": "Rua Exemplo",
    "neighborhood": "Centro",
    "complement": "Apto 101",
    "postalCode": "01234567",
    "number": 123
  },
  "userRoles": [1, 2],
  "userJobs": [1, 3]
}
```

**Required Fields:**

- `fullName`, `email`, `password`, `internalCode`, `dob`, `status`, `cpf`, `rg`, `pisPasep`, `ctps`, `maritalStatus`, `employerId`, `registrationType`, `registrationValue`, `userRoles`, `userJobs`

**Optional Fields:**

- `phone`, `gender`, `salary`, `address`

**Response:**

```json
{
  "id": 1,
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "5511999999999",
  "internalCode": "EMP001",
  "gender": "M",
  "dob": "1990-01-15T00:00:00.000Z",
  "status": true,
  "cpf": "123.456.789-00",
  "rg": "12.345.678-9",
  "pisPasep": "123.45678.90-1",
  "salary": 5000.00,
  "ctps": "1234567",
  "maritalStatus": "single",
  "employerId": 1,
  "registrationType": "CLT",
  "registrationValue": "REG001",
  "address": {
    "id": 1,
    "city": "São Paulo",
    "state": "SP",
    "street": "Rua Exemplo",
    "neighborhood": "Centro",
    "complement": "Apto 101",
    "postalCode": "01234567",
    "number": 123
  },
  "userRoles": [...],
  "userJobs": [...]
}
```

---

## 3. Get User by ID

**Method:** `GET`
**URL:** `/users/:id`

**Example:** `/users/1`

**Response:**

```json
{
  "id": 1,
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "5511999999999",
  "internalCode": "EMP001",
  "gender": "M",
  "dob": "1990-01-15T00:00:00.000Z",
  "status": true,
  "cpf": "123.456.789-00",
  "rg": "12.345.678-9",
  "pisPasep": "123.45678.90-1",
  "salary": 5000.00,
  "ctps": "1234567",
  "maritalStatus": "single",
  "employerId": 1,
  "registrationType": "CLT",
  "registrationValue": "REG001",
  "address": {
    "id": 1,
    "city": "São Paulo",
    "state": "SP",
    "street": "Rua Exemplo",
    "neighborhood": "Centro",
    "complement": "Apto 101",
    "postalCode": "01234567",
    "number": 123
  },
  "userRoles": [...],
  "userJobs": [...]
}
```

---

## 4. Update User

**Method:** `PUT`
**URL:** `/users/:id`

**Example:** `/users/1`

**Body (JSON):**

```json
{
  "fullName": "John Doe Updated",
  "email": "john.updated@example.com",
  "password": "newPassword123",
  "phone": "5511988888888",
  "internalCode": "EMP001",
  "gender": "M",
  "dob": "1990-01-15T00:00:00.000Z",
  "status": true,
  "cpf": "123.456.789-00",
  "rg": "12.345.678-9",
  "pisPasep": "123.45678.90-1",
  "salary": 6000.0,
  "ctps": "1234567",
  "maritalStatus": "married",
  "employerId": 1,
  "registrationType": "CLT",
  "registrationValue": "REG001",
  "address": {
    "city": "Rio de Janeiro",
    "state": "RJ",
    "street": "Av. Atlântica",
    "neighborhood": "Copacabana",
    "complement": "Cobertura",
    "postalCode": "22021001",
    "number": 456
  },
  "userRoles": [1, 2, 3],
  "userJobs": [2, 4]
}
```

**Required Fields:**

- `fullName`, `email`, `internalCode`, `dob`, `status`, `cpf`, `rg`, `pisPasep`, `ctps`, `maritalStatus`, `employerId`, `registrationType`, `registrationValue`, `userRoles`, `userJobs`

**Optional Fields:**

- `password`, `phone`, `gender`, `salary`, `address`

**Response:**

```json
{
  "id": 1,
  "fullName": "John Doe Updated",
  "email": "john.updated@example.com",
  "phone": "5511988888888",
  "internalCode": "EMP001",
  "gender": "M",
  "dob": "1990-01-15T00:00:00.000Z",
  "status": true,
  "cpf": "123.456.789-00",
  "rg": "12.345.678-9",
  "pisPasep": "123.45678.90-1",
  "salary": 6000.00,
  "ctps": "1234567",
  "maritalStatus": "married",
  "employerId": 1,
  "registrationType": "CLT",
  "registrationValue": "REG001",
  "address": {...},
  "userRoles": [...],
  "userJobs": [...]
}
```

---

## 5. Delete User

**Method:** `DELETE`
**URL:** `/users/:id`

**Example:** `/users/1`

**Response:**

```json
{
  "message": "deleted user successfully"
}
```

---

## Field Formats & Validations

### CPF Format

- Pattern: `XXX.XXX.XXX-XX`
- Example: `123.456.789-00`

### Phone Format

- Max length: 13 characters
- Example: `5511999999999`

### Date Format (dob)

- ISO 8601 format
- Example: `1990-01-15T00:00:00.000Z` or `1990-01-15`

### Postal Code (postalCode)

- Max length: 8 characters
- Example: `01234567`

### Arrays

- `userRoles`: Array of role IDs (numbers)
- `userJobs`: Array of job IDs (numbers)

---

## Notes

1. **Unique Fields:** The following fields must be unique:

   - `email`, `phone`, `internalCode`, `cpf`, `rg`, `pisPasep`, `ctps`, `registrationValue`

2. **Address:** The address object is optional when creating/updating a user. If provided, all address fields except `complement` are required.

3. **Password:** When updating, the password field is optional. If not provided, the existing password remains unchanged.

4. **Soft Delete:** Users are soft-deleted, meaning they're marked as deleted but not removed from the database.

5. **Pagination:** The index endpoint supports pagination through `page` and `perPage` query parameters.
