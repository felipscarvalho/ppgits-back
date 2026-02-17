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
