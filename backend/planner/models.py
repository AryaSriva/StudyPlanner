from django.db import models
from django.contrib.auth.models import User


class Task(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)  # NEW
    title = models.CharField(max_length=255)
    deadline = models.DateTimeField()
    estimated_hours = models.FloatField()
    priority = models.IntegerField()

    def __str__(self):
        return self.title


class ScheduleBlock(models.Model):
    task = models.ForeignKey(Task, on_delete=models.CASCADE)
    date = models.DateTimeField()
    hours = models.FloatField()
