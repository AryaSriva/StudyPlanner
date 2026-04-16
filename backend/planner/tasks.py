from celery import shared_task
from .models import Task, ScheduleBlock
from datetime import timedelta


@shared_task
def compute_schedule():
    ScheduleBlock.objects.all().delete()

    tasks = Task.objects.all().order_by("deadline")

    for task in tasks:
        hours_left = task.estimated_hours
        current_date = task.deadline

        while hours_left > 0:
            allocate = min(hours_left, 3)

            ScheduleBlock.objects.create(task=task, date=current_date, hours=allocate)

            hours_left -= allocate
            current_date -= timedelta(days=1)
