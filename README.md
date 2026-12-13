<div align="center">

# 🇧🇩 FixMyBD

### Report. Track. Improve Bangladesh.

A citizen-focused public issue reporting and tracking platform that connects communities, authorities and administrators through a shared reporting workflow.

[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Framework-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-ODM-880000)](https://mongoosejs.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-Frontend%20%26%20Backend-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

---

## 📌 About the Project

**FixMyBD** is a web-based platform designed to make public issue reporting more organized, transparent and accessible across Bangladesh.

This project was developed as part of the **CSE 3208 – Software Development Project - I** course.

Citizens can submit reports about local problems, provide location details and photos, follow progress and support reports raised by others. Relevant authorities can review reports and update their progress, while administrators manage users, categories, locations and overall platform activity.

The goal is to create a clear communication channel between citizens and responsible authorities — from reporting an issue to tracking its resolution.

## ✨ Key Features

### 👥 Role-Based Access

The platform supports three user roles, each with a separate workflow:

- **Citizen:** Submit public reports, browse issues, support reports, comment, track personal submissions and provide feedback.
- **Authority:** Access reports associated with the registered department and update report status with an authority response.
- **Admin:** Manage users, assign roles, manage categories and locations, assign authorities and monitor platform activity.

### 📝 Public Issue Reporting

- Submit reports with a title, description and issue category.
- Add location details using the administrative hierarchy: division, district, upazila.
- Attach photos as supporting evidence.
- Add an address and map coordinates when available.
- Browse public reports and open individual report details.

### 📍 Location & Map Support

- Store Bangladesh administrative location information.
- Keep optional latitude and longitude with a report.
- Display report locations on an interactive map using **Leaflet** and OpenStreetMap tiles.
- Provide location context to authorities when reviewing a report.

### 🔄 Report Status Tracking

Reports can move through a defined workflow:

`Submitted` → `Acknowledged` → `Under Assessment` → `Action Planned` → `In Progress` → `Completed`

Additional states include `Citizen Feedback`, `On Hold`, `Rejected` and `Reopened`.

A report also keeps a timeline of status updates, notes and update dates.

### 🤝 Community Participation

- Support reports to show community interest.
- Add comments to report discussions.
- Flag reports for review.
- Submit citizen feedback, including a rating and comment.

### 🔔 Notifications

Users receive in-app notifications for relevant activity, including report updates, authority responses and comments. Notifications can be marked as read individually or all at once.

### 📊 Dashboards & Administration

- Role-aware dashboard views.
- Report status summaries and activity overview.
- Priority issue and recent activity sections.
- Admin statistics for users, reports, categories, flagged reports and report distribution.
- User role and account activation management.
- Category and location management.
- Authority assignment for reports.

## 🗺️ Report Workflow

```mermaid
flowchart TD
    A[Citizen submits a public issue] --> B[Report is saved]
    B --> C[Admin reviews and assigns an authority]
    C --> D[Authority reviews the report]
    D --> E[Authority updates status and response]
    E --> F[Citizen receives a notification]
    F --> G{Issue completed?}
    G -- No --> D
    G -- Yes --> H[Citizen can provide feedback]
```

## 🧰 Technology Stack

| Area | Technology |
|---|---|
| Runtime | Node.js |
| Server Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Frontend | HTML, CSS, JavaScript |
| Authentication & Sessions | Express Session |
| Password Hashing | bcryptjs |
| Image Uploads | Multer |
| Session Storage | connect-mongo |
| Interactive Maps | Leaflet |
| Map Tiles | OpenStreetMap |
| Configuration | dotenv |

## 🏗️ Project Structure

```text
FixMyBD/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── commentController.js
│   ├── notificationController.js
│   └── reportController.js
├── middleware/
│   ├── auth.js                # Authentication and role checks
│   └── upload.js              # File upload handling
├── models/
│   ├── Category.js
│   ├── Comment.js
│   ├── Location.js
│   ├── Notification.js
│   ├── Report.js
│   └── User.js
├── public/
│   ├── css/                   # Stylesheets
│   ├── img/                   # Visual assets
│   ├── js/                    # Frontend logic and UI modules
│   └── index.html
├── routes/
│   ├── admin.js
│   ├── auth.js
│   ├── comments.js
│   ├── notifications.js
│   └── reports.js
├── seeds/
│   ├── seed.js                # Category and location seed data
│   └── seed-locations.js
├── uploads/                   # Uploaded images
├── .gitignore
├── package.json
└── server.js                  # Application entry point
```

## ⚙️ Getting Started

Follow these steps to run FixMyBD locally.

### Prerequisites

Make sure the following are installed:

- [Node.js](https://nodejs.org/) (includes npm)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or a MongoDB Atlas database
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/mahmuda-bk/FixMyBD.git
cd FixMyBD
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/fixmybd
SESSION_SECRET=replace_with_a_long_random_secret
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.


### 4. Seed Initial Data

The seed script adds the predefined issue categories and Bangladesh location data.

```bash
npm run seed
```

### 5. Start the Application

For normal use:

```bash
npm start
```

For development with automatic server restarts:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## 🔌 Main API Routes

The backend exposes REST-style endpoints under `/api`.

| Module | Base Route | Purpose |
|---|---|---|
| Authentication | `/api/auth` | Registration, login, logout, profile |
| Reports | `/api/reports` | Create, browse, view, support, update and provide feedback on reports |
| Comments | `/api/comments` | View, add and delete report comments |
| Notifications | `/api/notifications` | View notifications and manage read status |
| Administration | `/api/admin` | Manage users, categories, locations, assignments and dashboard statistics |

### Example Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register an account |
| `POST` | `/api/auth/login` | Log in |
| `GET` | `/api/auth/me` | Get the current user |
| `GET` | `/api/reports` | Browse public reports |
| `POST` | `/api/reports` | Submit a report |
| `GET` | `/api/reports/my` | Get the current user's reports |
| `GET` | `/api/reports/:id` | View a report |
| `POST` | `/api/reports/:id/support` | Support a report |
| `PUT` | `/api/reports/:id/status` | Update report status (authority access) |
| `POST` | `/api/reports/:id/feedback` | Submit citizen feedback |
| `GET` | `/api/notifications` | Get the current user's notifications |
| `GET` | `/api/admin/dashboard` | Get admin dashboard statistics |

> Most account-specific endpoints require an authenticated session. Authority and admin routes also enforce role checks where applicable.

## 🔐 Authentication & Access Control

- Passwords are hashed using `bcryptjs` before being stored.
- User sessions are handled with `express-session`.
- MongoDB-backed session storage is provided by `connect-mongo`.
- Authentication middleware protects restricted routes.
- Separate middleware checks authority and admin access.
- User roles are stored as `citizen`, `authority`, or `admin`.

## 🖼️ Screenshots

<div align="center">

| Home Page | Public Reports |
|:---:|:---:|
| ![FixMyBD Home](docs/screenshots/Home_Page.png) | ![Public Reports](docs/screenshots/Public_Reports.png) |

| Categories | Admin Dashboard |
|:---:|:---:|
| ![Categories](docs/screenshots/Categories.png) | ![Admin Dashboard](docs/screenshots/Admin_Dash.png) |

</div>

## 🚀 Future Improvements

- **Mobile Application:** Develop dedicated Android and iOS applications.
- **SMS and Email Notifications:** Send automatic updates through SMS and email.
- **Government Integration:** Connect the platform with relevant government departments and services.
- **AI-Based Features:** Use AI to classify reports and detect duplicate complaints.
- **Improved Security:** Add stronger authentication, input validation and security protection.
- **Performance Optimization:** Improve database queries and support more users.
- **Advanced Analytics:** Add more detailed statistics and geographical reports.
- **Multilingual Support:** Provide Bangla and English language options.

## 👩‍💻 Contributors

- [mahmuda-bk](https://github.com/mahmuda-bk)
- [israt2024](https://github.com/israt2024)
- [zaima-znm](https://github.com/zaima-znm)

Project Repository: [FixMyBD](https://github.com/mahmuda-bk/FixMyBD)

---

<div align="center">

**Built with the vision of making public issue reporting clearer, more transparent and more accessible across Bangladesh.**

🇧🇩 **FixMyBD — Report. Track. Improve.**

</div>
