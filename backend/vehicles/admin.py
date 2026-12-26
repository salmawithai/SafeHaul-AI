from django.contrib import admin
from .models import Vehicle


@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):

    list_display = (
        'vehicle_id',
        'vehicle_name',
        'status',
        'speed',
        'mileage',
        'braking',
        'risk_level',
        'created_at',
    )

    list_filter = ('status', 'risk_level')

    search_fields = ('vehicle_id', 'vehicle_name')