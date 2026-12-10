from datetime import timedelta
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.utils import timezone
from apps.accounts.models import Profile
from apps.problems.models import Problem, SolveRecord, Tag
from apps.contests.models import Contest, Participation
from apps.goals.models import Goal
from apps.reviews.models import ReviewItem
from apps.integrations.models import Integration

User = get_user_model()

PROBLEMS = [
    ("codeforces", "1891F", "A Growing Tree", 1700, ["Trees", "DFS"], "solved", 2, 46),
    ("atcoder", "ABC331F", "Palindrome Query", 1600, ["Hashing", "Strings"], "revising", 3, 71),
    ("codeforces", "1889B", "Doremy's Connecting Plan", 1500, ["Greedy", "Graph Theory"], "solved", 1, 32),
    ("leetcode", "76", "Minimum Window Substring", 1700, ["Strings", "Two Pointers"], "attempted", 4, 84),
    ("codeforces", "1872G", "Replace With Product", 1800, ["Greedy", "Mathematics"], "solved", 2, 54),
    ("atcoder", "ABC329E", "Stamp", 1400, ["Strings"], "solved", 2, 40),
    ("codeforces", "1867C", "MEX Game", 1300, ["Greedy"], "solved", 1, 18),
    ("quera", "20438", "Network Restoration", 1600, ["Graph Theory", "Data Structures"], "unsolved", 2, 65),
]


class Command(BaseCommand):
    help = "Seed reproducible development data (idempotent)."

    def handle(self, *args, **opts):
        user, created = User.objects.get_or_create(
            username="demo", defaults={"email": "demo@codepulse.dev", "display_name": "Arman Kian"})
        if created:
            user.set_password("demopass123")
            user.save()
        Profile.objects.get_or_create(user=user, defaults={"current_rating": 1516,
            "bio": "Competitive programmer focused on graphs and consistent practice."})

        for plat, ext, title, rating, tags, status, attempts, mins in PROBLEMS:
            prob, _ = Problem.objects.get_or_create(
                platform=plat, external_id=ext,
                defaults={"title": title, "rating": rating})
            prob.tags.set([Tag.objects.get_or_create(name=t)[0] for t in tags])
            SolveRecord.objects.get_or_create(
                user=user, problem=prob,
                defaults={"status": status, "attempts": attempts,
                          "time_spent_minutes": mins,
                          "date_solved": timezone.now().date() if status == "solved" else None})

        contests = [
            ("codeforces", "Codeforces Round 1054 (Div. 2)", 2184, 1482, 1516, 4, 7),
            ("atcoder", "AtCoder Beginner Contest 438", 1106, 1421, 1440, 5, 8),
            ("codeforces", "Codeforces Round 1048 (Div. 2)", 4832, 1497, 1482, 3, 7),
        ]
        for i, (plat, name, rank, before, after, solved, total) in enumerate(contests):
            c, _ = Contest.objects.get_or_create(
                platform=plat, name=name,
                defaults={"start_time": timezone.now() - timedelta(days=4 + i * 8)})
            Participation.objects.get_or_create(
                user=user, contest=c,
                defaults={"rank": rank, "rating_before": before, "rating_after": after,
                          "problems_solved": solved, "problems_total": total})

        for title, cat, cur, tgt in [
            ("Solve 30 problems in December", "practice", 18, 30),
            ("Reach 1550 Codeforces rating", "rating", 1516, 1550),
            ("Solve 10 graph problems", "topic", 6, 10),
            ("Participate in 4 contests", "contests", 2, 4)]:
            Goal.objects.get_or_create(user=user, title=title,
                defaults={"category": cat, "current": cur, "target": tgt,
                          "deadline": timezone.now().date() + timedelta(days=21)})

        for prob in Problem.objects.filter(records__user=user,
                                           records__status__in=["revising", "attempted"])[:3]:
            ReviewItem.objects.get_or_create(user=user, problem=prob,
                defaults={"priority": "high"})

        Integration.objects.get_or_create(user=user, platform="codeforces",
            defaults={"username": "armankian", "state": "disconnected"})

        self.stdout.write(self.style.SUCCESS("Seed complete. Demo login: demo / demopass123"))
