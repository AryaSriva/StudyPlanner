from rest_framework import serializers
from .models import Task, ScheduleBlock


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"


class ScheduleSerializer(serializers.ModelSerializer):
    task = serializers.StringRelatedField()

    class Meta:
        model = ScheduleBlock
        fields = "__all__"
