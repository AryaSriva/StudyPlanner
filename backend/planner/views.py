from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Task, ScheduleBlock
from .serializers import TaskSerializer, ScheduleSerializer
from .tasks import compute_schedule


# CREATE
@api_view(["POST"])
def create_task(request):
    user = User.objects.first()  # simple user system (fast version)

    data = request.data.copy()
    data["user"] = user.id

    serializer = TaskSerializer(data=data)

    if serializer.is_valid():
        serializer.save()

        compute_schedule.delay()  # async

        return Response(serializer.data)

    return Response(serializer.errors, status=400)


# READ (tasks)
@api_view(["GET"])
def get_tasks(request):
    user = User.objects.first()
    tasks = Task.objects.filter(user=user)
    serializer = TaskSerializer(tasks, many=True)
    return Response(serializer.data)


# READ (schedule)
@api_view(["GET"])
def get_schedule(request):
    user = User.objects.first()
    blocks = ScheduleBlock.objects.filter(task__user=user)
    serializer = ScheduleSerializer(blocks, many=True)
    return Response(serializer.data)


# UPDATE
@api_view(["PUT"])
def update_task(request, task_id):
    try:
        task = Task.objects.get(id=task_id)
    except Task.DoesNotExist:
        return Response({"error": "Task not found"}, status=404)

    serializer = TaskSerializer(task, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()

        compute_schedule.delay()

        return Response(serializer.data)

    return Response(serializer.errors, status=400)


# DELETE
@api_view(["DELETE"])
def delete_task(request, task_id):
    try:
        task = Task.objects.get(id=task_id)
    except Task.DoesNotExist:
        return Response({"error": "Task not found"}, status=404)

    task.delete()

    compute_schedule.delay()

    return Response({"message": "Deleted"})
