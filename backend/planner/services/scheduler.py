from datetime import datetime, timedelta


def generate_schedule(tasks, daily_limit=6):
    schedule = []
    today = datetime.now().date()

    # Priority-aware sorting
    tasks = sorted(tasks, key=lambda t: (t.deadline, -t.priority))

    for task in tasks:
        remaining = task.estimated_hours
        current_day = today

        while remaining > 0:
            hours = min(daily_limit, remaining)

            schedule.append({"task": task, "date": current_day, "hours": hours})

            remaining -= hours
            current_day += timedelta(days=1)

    return schedule
