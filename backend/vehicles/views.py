from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Vehicle
from .serializers import VehicleSerializer


class VehicleViewSet(viewsets.ModelViewSet):

    queryset = Vehicle.objects.all()
    serializer_class = VehicleSerializer
    permission_classes = [IsAuthenticated]

    def calculate_risk(self, serializer):

        speed = serializer.validated_data.get(
            'speed', serializer.instance.speed
        )

        mileage = serializer.validated_data.get(
            'mileage', serializer.instance.mileage
        )

        braking = serializer.validated_data.get(
            'braking', serializer.instance.braking
        )

        score = 0

        if speed > 80:
            score += 30

        if mileage > 10000:
            score += 20

        if braking > 5:
            score += 40

        if score >= 60:
            risk_level = 'High'

        elif score >= 30:
            risk_level = 'Medium'

        else:
            risk_level = 'Low'

        serializer.save(
            risk_score=score,
            risk_level=risk_level
        )

    def perform_update(self, serializer):
        self.calculate_risk(serializer)

    def perform_create(self, serializer):
        serializer.save()
        self.calculate_risk(serializer)