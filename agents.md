Always use Context7 MCP when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.

# SEGURO - Business Logic & Domain Documentation

**SEGURO** is a comprehensive platform designed for the management of hospital environments and employee health, specifically defined to comply with Brazilian federal laws and regulations regarding occupational safety and health.

The system is modular, dividing responsibilities into key areas: **Psychological (PSI)**, **Occupational Health (PCMSO)**, and **Maintenance**.

## 1. Core Domain
The core of the system manages the fundamental entities required for hospital administration.

-   **Employees & Users:**
    -   Users are categorized by **Roles** (RBAC) and **Jobs**.
    -   The system tracks **Employers** and their relationships with employees.
-   **Structure:**
    -   The hospital is strictly organized into **Ambients** (Environments/Rooms), which is crucial for maintenance and risk assessment.

## 2. Modules

### 2.1. Psychological Module (PSI)
Focuses on the mental health monitoring of employees, a critical aspect of occupational health in high-stress hospital environments.

-   **Patient Management:** Tracks employees as patients for psychological evaluation.
-   **Consultations & Follow-ups:** Records individual or group sessions (`Consultation`, `FollowUp`).
-   **Reports:** Generates private patient reports (`PatientReport`) to document progress and clinical observations.
-   **Compliance:** Ensures confidentiality and proper record-keeping as required by professional councils.

### 2.2. PCMSO Module (Occupational Health)
Manages the **Program of Medical Control of Occupational Health (PCMSO)**, ensuring compliance with **NR-7** (Regulatory Standard 7).

-   **CAT (Comunicação de Acidente de Trabalho):**
    -   Digital management of Work Accident Communications.
    -   Links incidents to specific employees and detailed occurrences.
-   **CID Integration:**
    -   Full integration with **CID** (International Classification of Diseases) to categorize health issues and work-related accidents (`CatCid`, `Cid`).
-   **Health Regulations:**
    -   Designed to generate data for federal reporting and internal safety audits.

### 2.3. Maintenance Module (PMOC)
Focuses on the **Maintenance Plan, Operation, and Control (PMOC)**, essential for hospital safety and compliance with **Lei 13.589/2018** and **ANVISA** regulations.

-   **Asset Management:**
    -   **Ambients:** Detailed registry of all hospital rooms/areas.
    -   **Equipments:** Tracking of machinery and medical devices associated with specific ambients.
-   **Service Orders:**
    -   Lifecycle management of maintenance tasks (`ServiceOrder`).
    -   Assigns tasks to specific teams or technicians.
-   **PMOC Execution:**
    -   **Forms & Checklists:** Dynamic forms (`Form`, `Question`, `QuestionOption`) for routine inspections.
    -   **Answers:** Records distinct answers (`UserFormAnswer`) to validate maintenance routings.
    -   **PMOCS:** The core entity linking maintenance plans to execution.

## 3. Regulatory Compliance (Brazilian Federal Laws)
The application is built to satisfy specific legal requirements:

-   **NR-7 (PCMSO):** Occupational health monitoring.
-   **Lei 13.589/2018 (PMOC):** Mandatory maintenance of air conditioning and public collective environments (extrapolated here to general hospital maintenance).
-   **Social Security Laws:** facilitating the generation of CAT (Work Accident Communication).

## 4. Glossary for Development

-   **Ambient:** A specific physical space within the hospital (e.g., "ICU 1", "Reception").
-   **CAT:** Work Accident Communication (official government form).
-   **CID:** International Classification of Diseases.
-   **PMOC:** Plan of Maintenance, Operation, and Control.
-   **Service Order (OS):** An authorization to perform a specific maintenance job.


# Backend Architecture (AdonisJS v6)

This document outlines the architecture, conventions, and technical details for the Backend service. It is designed to provide AI agents with the necessary context to effectively work on the codebase.

## 1. Technology Stack

-   **Framework:** [AdonisJS v6](https://docs.adonisjs.com/)
-   **Runtime:** Node.js (v20+)
-   **Language:** TypeScript
-   **Database:** PostgreSQL
-   **ORM:** Lucid (`@adonisjs/lucid`)
-   **Validation:** VineJS (`@vinejs/vine`)
-   **Authentication:** `@adonisjs/auth` (Session/Token based - check `config/auth.ts`)
-   **Testing:** Japa (`@japa/runner`)

## 2. Directory Structure & Organization

The project follows the standard AdonisJS structure with a modular organization for business logic.

```
back/
├── app/
│   ├── controllers/         # Http Controllers (MVC)
│   │   ├── maintenance/     # 'Maintenance' module controllers
│   │   ├── pcmso/           # 'PCMSO' module controllers
│   │   ├── psi/             # 'PSI' module controllers
│   │   └── *.ts             # Core controllers (Auth, User, Roles, etc.)
│   ├── models/              # Database Models (Lucid)
│   │   ├── maintenance/
│   │   ├── pcmso/
│   │   ├── psi/
│   │   └── *.ts
│   ├── middleware/          # Http Middleware
│   ├── services/            # Business Logic & Service Layer
│   ├── validators/          # VineJS Validators
│   └── exceptions/          # Custom Exception Definitions
├── config/                  # Application Configuration (database, auth, etc.)
├── database/
│   ├── migrations/          # Database Schema Migrations
│   └── seeders/             # Data Seeders
├── start/
│   ├── routes.ts            # Http Routes Definitions
│   ├── kernel.ts            # Middleware Register & Server Boot
│   └── validator.ts         # Custom Validation Rules
├── tests/                   # Japa Tests (Unit & Functional)
└── adonisrc.ts              # Framework Configuration
```

### Modular Pattern
Feature-specific logic (e.g., `maintenance`, `pcmso`, `psi`) is grouped within subdirectories in `controllers` and `models`. When adding new features, respect this separation.

## 3. Key Conventions

### Naming
-   **Files:** Snake case or kebab case (Adonis default).
-   **Classes:** PascalCase (e.g., `UserController`).
-   **Database Tables:** Plural, snake_case (e.g., `users`, `auth_access_tokens`).
-   **Route Names:** proper.action (e.g., `users.index`, `auth.login`).

### Controller Implementation
-   Controllers should remain thin.
-   Complex business logic must be delegated to **Services** (`app/services`).
-   Input validation must be handled using **VineJS** validators (`app/validators`).

### Models (Lucid)
-   Models leverage Lucid ORM.
-   Relationships (HasOne, HasMany, BelongsTo) are defined using decorators.
-   `DateTime` columns use `luxon`.

### Authentication
-   Authentication is handled via the `@adonisjs/auth` package.
-   User model: `app/models/user.ts`.
-   Access Tokens: `app/models/auth_acess_token.ts`.

## 4. Development Workflow

### Commands
-   **Start Dev Server:** `npm run dev` (Hot Module Replacement enabled)
-   **Build Production:** `npm run build`
-   **Run Tests:** `npm test`
-   **Lint:** `npm run lint`
-   **Format:** `npm run format`

### ACE Commands (Adonis CLI)
-   `node ace make:controller [Name]`
-   `node ace make:model [Name]`
-   `node ace make:service [Name]`
-   `node ace migration:run`
