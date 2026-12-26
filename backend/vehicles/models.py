from django.db import models


class Vehicle(models.Model):

    RISK_CHOICES = [
        ('Low', 'Low'),
        ('Medium', 'Medium'),
        ('High', 'High'),
    ]

    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Inactive', 'Inactive'),
    ]

    vehicle_id = models.CharField(
        max_length=20,
        unique=True
    )

    vehicle_name = models.CharField(max_length=100)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Active'
    )

    speed = models.FloatField(default=0)
    mileage = models.FloatField(default=0)
    braking = models.IntegerField(default=0)

    risk_score = models.IntegerField(default=0)

    risk_level = models.CharField(
        max_length=10,
        choices=RISK_CHOICES,
        default='Low'
    )

    # Maintenance tracking fields
    last_maintenance_date = models.DateField(
        null=True,
        blank=True
    )

    next_maintenance_date = models.DateField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.vehicle_id} - {self.vehicle_name}"


class MaintenanceRecord(models.Model):

    STATUS_CHOICES = [
        ('Scheduled', 'Scheduled'),
        ('Completed', 'Completed'),
    ]

    vehicle = models.ForeignKey(
        Vehicle,
        on_delete=models.CASCADE,
        related_name='maintenance_records'
    )

    scheduled_date = models.DateField()

    completed_date = models.DateField(
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Scheduled'
    )

    service_notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.vehicle.vehicle_id} - {self.scheduled_date}"