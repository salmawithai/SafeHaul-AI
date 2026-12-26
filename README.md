# SafeHaul AI

**Intelligent Fleet Safety and Risk Management Platform**

SafeHaul AI is a full-stack web application built using Python, Django, Django REST Framework, HTML, CSS and JavaScript to manage fleet vehicles, monitor risk levels and track maintenance activities.

## Project Overview

SafeHaul AI provides a centralized platform for fleet managers to monitor vehicle performance, evaluate safety risks and manage scheduled maintenance.

The platform combines rule-based risk scoring, interactive dashboards and REST APIs to support fleet safety management.

## Key Features

### 1. Fleet Dashboard

- Total and active vehicle monitoring
- High-risk vehicle tracking
- Maintenance due monitoring
- Average fleet risk score
- Interactive risk distribution chart

### 2. Vehicle Management

- Add, view, update and delete vehicles
- Search and filter vehicles
- Monitor vehicle speed, mileage and braking events
- Automatic risk score calculation

### 3. Risk Analysis

- Rule-based vehicle risk scoring
- Automatic risk classification
- Individual vehicle risk monitoring
- Low, Medium and High risk categories

### 4. Maintenance Management

- Create and manage maintenance records
- Schedule vehicle maintenance
- Track maintenance completion
- Monitor due and overdue maintenance
- Display maintenance information on the dashboard

### 5. REST API Integration

- Vehicle management APIs
- Maintenance management APIs
- JSON-based data exchange
- Authentication and permission management

### 6. Responsive Web Interface

- Common navigation across pages
- Reusable Django base template
- Responsive dashboard and forms
- CSS styling and JavaScript functionality

## Technology Stack

| Technology            | Purpose                       |
| --------------------- | ----------------------------- |
| Python                | Backend programming           |
| Django                | Web application framework     |
| Django REST Framework | REST API development          |
| HTML5                 | Page structure                |
| CSS3                  | Styling and responsive design |
| JavaScript            | Frontend functionality        |
| SQLite                | Database management           |
| Chart.js              | Dashboard visualization       |
| Git & GitHub          | Version control               |
| VS Code               | Development environment       |

## System Architecture

```text
User
  ↓
HTML, CSS and JavaScript
  ↓
Django REST Framework API
  ↓
Django Backend and Risk Logic
  ↓
SQLite Database
```

## Risk Scoring Logic

The current version uses a rule-based risk scoring system.

| Risk Factor    | Condition    | Score |
| -------------- | ------------ | ----: |
| Speed          | Above 80     |   +30 |
| Mileage        | Above 10,000 |   +20 |
| Braking Events | Above 5      |   +40 |

### Risk Classification

| Risk Level | Score        |
| ---------- | ------------ |
| Low        | Below 30     |
| Medium     | 30–59        |
| High       | 60 and above |

## Project Structure

```text
SafeHaul-AI/
├── backend/
│   ├── safehaul_backend/
│   │   ├── settings.py
│   │   └── urls.py
│   ├── vehicles/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   ├── templates/
│   │   ├── base.html
│   │   ├── index.html
│   │   └── pages/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
├── docs/
├── ml_models/
├── tests/
├── .gitignore
└── README.md
```

## REST API Endpoints

| Endpoint                 | Methods                 | Description                             |
| ------------------------ | ----------------------- | --------------------------------------- |
| `/api/vehicles/`         | GET, POST               | List and create vehicles                |
| `/api/vehicles/{id}/`    | GET, PUT, PATCH, DELETE | Manage individual vehicles              |
| `/api/maintenance/`      | GET, POST               | List and create maintenance records     |
| `/api/maintenance/{id}/` | GET, PATCH              | Retrieve and update maintenance records |

## Application Pages

| Page          | URL                     |
| ------------- | ----------------------- |
| Home          | `/`                     |
| Dashboard     | `/pages/dashboard/`     |
| Vehicles      | `/pages/vehicles/`      |
| Risk Analysis | `/pages/risk-analysis/` |
| Maintenance   | `/pages/maintenance/`   |
| About         | `/pages/about/`         |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/salmawithai/SafeHaul-AI.git
cd SafeHaul-AI/backend
```

### 2. Create a Virtual Environment

```powershell
python -m venv venv
```

### 3. Install Dependencies

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
DJANGO_SECRET_KEY=your-own-secret-key
```

### 5. Apply Database Migrations

```powershell
.\venv\Scripts\python.exe manage.py migrate
```

### 6. Create an Admin Account

```powershell
.\venv\Scripts\python.exe manage.py createsuperuser
```

### 7. Start the Development Server

```powershell
.\venv\Scripts\python.exe manage.py runserver
```

Open the application in your browser:

http://127.0.0.1:8000/

Admin panel:

http://127.0.0.1:8000/admin/

Log in through the admin panel to access authenticated API functionality.

## Future Enhancements

- Machine learning-based risk prediction
- Real-time vehicle monitoring
- Automated safety alerts
- Advanced fleet analytics
- Automatic maintenance reminders
- Cloud deployment

## Project Status

🚧 Under Active Development

- [x] Vehicle management
- [x] Fleet dashboard
- [x] Rule-based risk scoring
- [x] Risk analysis
- [x] Maintenance management
- [x] REST API integration
- [x] Django template inheritance
- [ ] Machine learning integration
- [ ] Cloud deployment

## Developer

**Salma**

Computer Science Engineering Graduate | Python Developer | Software Developer | AI/ML Enthusiast

- GitHub: https://github.com/salmawithai
- LinkedIn: https://linkedin.com/in/shaik-salma-b982a6349
