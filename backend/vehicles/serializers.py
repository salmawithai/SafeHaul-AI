from rest_framework import serializers
from .models import Vehicle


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