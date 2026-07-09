# Kudos System Specification

## 1. Overview
The Kudos system is an internal tool within the employee portal that allows staff members to publicly recognize and show appreciation for their colleagues' work. This feature promotes a positive workplace culture and boosts morale by making recognition visible across the company.

## 2. Functional Requirements

### 2.1 User Roles
*   **Employee (Standard User):** Can submit kudos to other employees and view the public kudos feed.
*   **Administrator:** Has all the privileges of an Employee, plus the ability to moderate the kudos feed (hide or delete inappropriate content).

### 2.2 User Stories
*   **US-1 (Submission):** As an Employee, I want to be able to select a colleague from a list and write a short message of appreciation, so that I can formally thank them for their help.
*   **US-2 (Viewing):** As an Employee, I want to see a public feed on the main dashboard displaying all recently submitted kudos, so that I can see the positive contributions happening across the team.
*   **US-3 (Moderation):** As an Administrator, I want to be able to hide or delete inappropriate kudos messages from the public feed, so that the platform remains professional and adheres to company guidelines.

## 3. Technical Design

### 3.1 Architecture Overview
The system will be implemented as a web application utilizing HTML, CSS, and Vanilla JavaScript for the frontend. For the purpose of this simulation, the backend and database will be mocked using JavaScript objects and `localStorage`.

### 3.2 Database Schema (Proposed)

To fulfill the requirements, particularly content moderation, the following simplified schema is proposed:

#### Table: `Users`
| Field Name | Data Type | Constraints/Details | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto-increment | Unique identifier for the user. |
| `name` | String | Not Null | The full name of the employee. |
| `role` | Enum | 'employee', 'admin' | Defines the user's role and privileges. |

#### Table: `Kudos`
| Field Name | Data Type | Constraints/Details | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto-increment | Unique identifier for the kudos message. |
| `sender_id` | Integer | Foreign Key (Users.id) | The ID of the employee sending the kudos. |
| `receiver_id` | Integer | Foreign Key (Users.id) | The ID of the employee receiving the kudos. |
| `message` | Text | Not Null | The content of the appreciation message. |
| `created_at` | Timestamp | Default: Current Time | When the kudos was submitted. |
| `is_visible` | Boolean | Default: True | Controls visibility on the public feed (Moderation feature). |

### 3.3 UI Components
*   **Dashboard Feed:** A scrollable list component displaying active (`is_visible: true`) kudos records, sorted by `created_at` descending.
*   **Submission Form:** A form component containing:
    *   A dropdown/select menu populated with active `Users`.
    *   A text area for the kudos message.
    *   A submit button.
*   **Admin Controls (Conditional):** If the current user's role is 'admin', a "Hide" or "Delete" button will be rendered next to each message in the Dashboard Feed.
