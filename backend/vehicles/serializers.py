from rest_framework import serializers
from .models import Vehicle, MaintenanceRecord


class VehicleSerializer(serializers.ModelSerializer):

    class Meta:
        model = Vehicle

        fields = [
            'id',
            'vehicle_id',
            'vehicle_name',
            'status',
            'speed',
            'mileage',
            'braking',
            'risk_score',
            'risk_level',
            'last_maintenance_date',
            'next_maintenance_date',
            'created_at',
        ]

        read_only_fields = ['id', 'created_at']


class MaintenanceRecordSerializer(serializers.ModelSerializer):

    vehicle_id = serializers.CharField(
        source='vehicle.vehicle_id',
        read_only=True
    )

    vehicle_name = serializers.CharField(
        source='vehicle.vehicle_name',
        read_only=True
    )

    class Meta:
        model = MaintenanceRecord

        fields = [
            'id',
            'vehicle',
            'vehicle_id',
            'vehicle_name',
            'scheduled_date',
            'completed_date',
            'status',
            'service_notes',
            'created_at',
        ]

        read_only_fields = ['id', 'created_at']