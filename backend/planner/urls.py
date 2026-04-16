from django.urls import path
from .views import (
    create_task,
    get_tasks,
    get_schedule,
    update_task,
    delete_task,
)

urlpatterns = [
    path("api/task", create_task),
    path("api/tasks", get_tasks),
    path("api/schedule", get_schedule),
    path("api/task/<int:task_id>", update_task),
    path("api/task/<int:task_id>/delete", delete_task),
]
