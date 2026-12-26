from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

urlpatterns = [

    # Admin panel
    path('admin/', admin.site.urls),

    # REST API
    path('api/', include('vehicles.urls')),

    # Home page
    path(
        '',
        TemplateView.as_view(template_name='index.html'),
        name='home'
    ),

    # Dashboard page
    path(
        'pages/dashboard/',
        TemplateView.as_view(template_name='pages/dashboard.html'),
        name='dashboard'
    ),

    # Vehicles page
    path(
        'pages/vehicles/',
        TemplateView.as_view(template_name='pages/vehicles.html'),
        name='vehicles'
    ),

    # Risk Analysis page
    path(
        'pages/risk-analysis/',
        TemplateView.as_view(template_name='pages/risk-analysis.html'),
        name='risk-analysis'
    ),

    # Maintenance page — NEW
    path(
        'pages/maintenance/',
        TemplateView.as_view(template_name='pages/maintenance.html'),
        name='maintenance'
    ),

    # About page
    path(
        'pages/about/',
        TemplateView.as_view(template_name='pages/about.html'),
        name='about'
    ),
]