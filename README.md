# SafeHaul AI

An intelligent fleet safety and risk management platform
built using Python, Django, REST Framework, HTML, CSS
and JavaScript.

## Project Overview

SafeHaul AI helps fleet managers monitor vehicles,
evaluate risk levels and track fleet safety performance
through a centralized dashboard.

## Key Features

- Vehicle management
- Fleet monitoring dashboard
- Vehicle risk scoring
- Risk classification (Low, Medium, High)
- Maintenance monitoring
- REST API integration
- Responsive web interface

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Python, Django
- **API:** Django REST Framework
- **Database:** SQLite
- **Version Control:** Git, GitHub
- **Development Tool:** VS Code

## Project Structure

```text
SafeHaul-AI/
├── backend/
│   ├── safehaul_backend/
│   ├── vehicles/
│   ├── static/
│   ├── templates/
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
├── frontend/
├── docs/
├── ml_models/
├── tests/
├── .gitignore
└── README.md
```

## System Architecture

User Interface → Django Backend → REST API → SQLite Database

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/salmawithai/SafeHaul-AI.git
cd SafeHaul-AI/backend
```

### 2. Create a virtual environment

```powershell
python -m venv venv
```

### 3. Install dependencies

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory.

Add your own Django secret key:

```env
DJANGO_SECRET_KEY=your-own-secret-key
```

### 5. Run database migrations

```powershell
.\venv\Scripts\python.exe manage.py migrate
```

### 6. Start the server

```powershell
.\venv\Scripts\python.exe manage.py runserver
```

Open http://127.0.0.1:8000/ in your browser.

## Future Enhancements

- Machine learning-based risk prediction
- Real-time vehicle monitoring
- Advanced fleet analytics
- Automated safety alerts
- Cloud deployment

## Developer

**Salma**

- GitHub: https://github.com/salmawithai
- LinkedIn: https://linkedin.com/in/shaik-salma-b982a6349
