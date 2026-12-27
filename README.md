# SafeHaul AI

**Intelligent Fleet Safety and Risk Management Platform**

SafeHaul AI is a full-stack web application built using Python, Django, Django REST Framework, HTML, CSS and JavaScript to manage fleet vehicles, monitor risk levels and track maintenance activities.

## Project Overview

SafeHaul AI provides a centralized platform for fleet managers to monitor vehicle performance, evaluate safety risks and manage scheduled maintenance.

The platform combines rule-based risk scoring, interactive dashboards, reusable Django templates and REST APIs to support fleet safety management.

## Key Features

### 1. Fleet Dashboard

- Total and active vehicle monitoring
- High-risk vehicle tracking
- Maintenance due monitoring
- Average fleet risk score
- Interactive risk distribution chart using Chart.js
- Vehicle risk monitoring table
- Maintenance due vehicles table

### 2. Vehicle Management

- Add, view, update and delete vehicles
- Search and filter vehicles
- Monitor vehicle speed, mileage and braking events
- Automatic risk score calculation
- Vehicle status management
- Database storage using Django ORM

### 3. Risk Analysis

- Rule-based vehicle risk scoring
- Automatic risk classification
- Individual vehicle risk monitoring
- Low, Medium and High risk categories
- Risk score visualization

### 4. Maintenance Management

- Create and manage maintenance records
- Schedule vehicle maintenance
- Track maintenance completion
- Monitor due and overdue maintenance
- Mark maintenance records as completed
- Display maintenance information on the dashboard
- REST API connectivity for maintenance records

### 5. REST API Integration

- Vehicle management APIs
- Maintenance management APIs
- JSON-based data exchange
- Django REST Framework serializers
- Authentication and permission management
- Frontend and backend API connectivity

### 6. Responsive Web Interface

- Common navigation across all pages
- Reusable Django base template
- Responsive dashboard and forms
- CSS styling and JavaScript functionality
- Consistent page design

### 7. Django Template Inheritance

All application pages use a shared Django base template to reduce duplicate HTML code and improve maintainability.

- Centralized navigation bar
- Reusable page structure
- Page-specific CSS and JavaScript
- Consistent navigation across the application
- Dynamic navigation using Django URL tags

**Reusable template blocks:**

- `title`
- `body_class`
- `content`
- `extra_css`
- `extra_js`

## Technology Stack

| Technology            | Purpose                                    |
| --------------------- | ------------------------------------------ |
| Python                | Backend programming                        |
| Django                | Web application framework                  |
| Django REST Framework | REST API development                       |
| Django ORM            | Database operations                        |
| Django Templates      | Dynamic and reusable HTML pages            |
| HTML5                 | Page structure                             |
| CSS3                  | Styling and responsive design              |
| JavaScript            | Frontend functionality and API integration |
| SQLite                | Database management                        |
| Chart.js              | Dashboard visualization                    |
| Git & GitHub          | Version control                            |
| VS Code               | Development environment                    |

## System Architecture

```text
User
  |
  v
HTML + CSS + JavaScript
  |
  v
Django Templates (base.html)
  |
  v
Django REST Framework API
  |
  v
Django Backend and Risk Logic
  |
  v
Django ORM
  |
  v
SQLite Database
```

## Application Workflow

1. The user interacts with the web application.
2. Django renders the requested HTML page.
3. JavaScript sends requests to REST API endpoints.
4. Django REST Framework processes the requests.
5. Serializers validate and convert data.
6. Django ORM communicates with the SQLite database.
7. Risk scoring logic calculates vehicle risk levels.
8. API responses return JSON data.
9. The frontend displays updated information.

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

### Example Calculation

| Risk Factor          | Vehicle Value |  Score |
| -------------------- | ------------: | -----: |
| Speed                |            90 |    +30 |
| Mileage              |        12,000 |    +20 |
| Braking Events       |             7 |    +40 |
| **Total Risk Score** |               | **90** |

**Predicted Risk Level: High**

The current risk scoring system is rule-based. Machine learning-based prediction is planned for future development.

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
│   │       ├── dashboard.html
│   │       ├── vehicles.html
│   │       ├── risk-analysis.html
│   │       ├── maintenance.html
│   │       └── about.html
│   ├── manage.py
│   └── requirements.txt
├── frontend/
├── docs/
├── ml_models/
├── tests/
├── .gitignore
└── README.md
```

## Django Template Structure

The shared `base.html` template provides a common layout for all application pages.

```text
base.html
   |
   ├── Home
   ├── Dashboard
   ├── Vehicles
   ├── Risk Analysis
   ├── Maintenance
   └── About
```

### Benefits of Template Inheritance

- Reduces duplicate HTML code
- Improves code readability
- Simplifies future updates
- Maintains consistent navigation
- Supports reusable page layouts
- Allows page-specific styling and JavaScript

## REST API Endpoints

| Endpoint                 | Methods                 | Description                             |
| ------------------------ | ----------------------- | --------------------------------------- |
| `/api/vehicles/`         | GET, POST               | List and create vehicles                |
| `/api/vehicles/{id}/`    | GET, PUT, PATCH, DELETE | Manage individual vehicles              |
| `/api/maintenance/`      | GET, POST               | List and create maintenance records     |
| `/api/maintenance/{id}/` | GET, PATCH              | Retrieve and update maintenance records |

### API Response Example

```json
{
  "id": 1,
  "vehicle_id": "VH001",
  "vehicle_name": "Tata Truck",
  "risk_score": 70,
  "risk_level": "High"
}
```

_Illustrative response for vehicle risk information._

## Application Pages

| Page          | URL                     |
| ------------- | ----------------------- |
| Home          | `/`                     |
| Dashboard     | `/pages/dashboard/`     |
| Vehicles      | `/pages/vehicles/`      |
| Risk Analysis | `/pages/risk-analysis/` |
| Maintenance   | `/pages/maintenance/`   |
| About         | `/pages/about/`         |
| Admin Panel   | `/admin/`               |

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

Create a `.env` file inside the backend directory if environment-based configuration is enabled.

```env
DJANGO_SECRET_KEY=your-own-secret-key
```

Never commit secret keys or environment files to GitHub.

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

### 8. Open the Application

Application:

http://127.0.0.1:8000/

Admin panel:

http://127.0.0.1:8000/admin/

Log in through the admin panel to access authenticated API functionality.

## Database Management

SafeHaul AI uses SQLite and Django ORM for persistent data storage.

### Vehicle Management

- Vehicle identification
- Vehicle name
- Vehicle status
- Speed
- Mileage
- Braking events
- Risk score
- Risk classification

### Maintenance Management

- Vehicle association
- Scheduled maintenance date
- Maintenance completion date
- Maintenance status
- Maintenance history

## Development Tools

- Python
- VS Code
- Django
- Django REST Framework
- SQLite
- Git
- GitHub
- Browser Developer Tools
- Django Admin

## Future Enhancements

### Phase 1: Application Testing

- [ ] Complete maintenance workflow testing
- [ ] Validate dashboard maintenance counts
- [ ] Test vehicle CRUD operations
- [ ] Implement automated API tests
- [ ] Improve frontend error handling

### Phase 2: AI and Machine Learning

- [ ] Machine learning-based risk prediction
- [ ] Vehicle risk classification models
- [ ] Predictive maintenance
- [ ] Model training and evaluation
- [ ] ML model integration with Django

### Phase 3: Advanced Fleet Management

- [ ] Real-time vehicle monitoring
- [ ] Automated safety alerts
- [ ] Advanced fleet analytics
- [ ] Automatic maintenance reminders
- [ ] Role-based access control

### Phase 4: Deployment

- [ ] PostgreSQL database integration
- [ ] Docker containerization
- [ ] Cloud deployment
- [ ] Production configuration
- [ ] CI/CD pipeline

## Project Status

🚧 **Under Active Development**

- [x] Frontend development
- [x] Django backend integration
- [x] Vehicle management
- [x] Fleet dashboard
- [x] Rule-based risk scoring
- [x] Risk analysis
- [x] Maintenance record management
- [x] REST API integration
- [x] SQLite database integration
- [x] Chart.js visualization
- [x] Django template inheritance
- [x] Shared navigation bar
- [x] GitHub repository integration
- [ ] Complete automated testing
- [ ] Machine learning integration
- [ ] Cloud deployment

## Latest Development Updates

### Version 1.1 — Django Template Refactoring

- Introduced a shared Django base template.
- Converted application pages to template inheritance.
- Centralized the navigation bar.
- Reduced duplicate HTML code.
- Improved project maintainability.
- Standardized page layouts.
- Updated Django URL-based navigation.

### Version 1.0 — Full-Stack Application

- Developed vehicle management functionality.
- Integrated Django REST Framework APIs.
- Implemented rule-based risk scoring.
- Developed the fleet dashboard.
- Integrated maintenance management.
- Connected the frontend with the SQLite database.
- Added interactive risk visualization using Chart.js.

## Developer

**Salma**

Computer Science Engineering Graduate | Python Developer | Software Developer | AI/ML Enthusiast

- GitHub: https://github.com/salmawithai
- LinkedIn: https://linkedin.com/in/shaik-salma-b982a6349
