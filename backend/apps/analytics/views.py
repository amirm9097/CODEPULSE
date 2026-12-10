from django.db.models import Avg, Count, Q
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.problems.models import SolveRecord
from apps.contests.models import Participation

TOPIC_LIST = ["Dynamic Programming", "Graph Theory", "Greedy", "Binary Search",
              "Data Structures", "Mathematics", "Number Theory", "Strings",
              "Geometry", "Constructive Algorithms"]
BANDS = ["800-1000", "1100-1300", "1400-1600", "1700-1900", "2000-2200", "2300+"]


class OverviewView(APIView):
    def get(self, request):
        records = SolveRecord.objects.filter(user=request.user)
        solved = records.filter(status="solved").count()
        total = records.count()
        parts = Participation.objects.filter(user=request.user)
        latest = parts.first()
        return Response({
            "problems_solved": solved,
            "total_tracked": total,
            "success_rate": round(solved / total * 100, 1) if total else 0,
            "current_rating": latest.rating_after if latest else 0,
            "contests_entered": parts.count(),
        })


class DifficultyView(APIView):
    def get(self, request):
        records = SolveRecord.objects.filter(user=request.user).select_related("problem")
        buckets = {b: {"solved": 0, "attempted": 0} for b in BANDS}
        for r in records:
            b = r.problem.difficulty_band
            buckets[b]["attempted"] += 1
            if r.status == "solved":
                buckets[b]["solved"] += 1
        data = [{"band": b, **v,
                 "success_rate": round(v["solved"] / v["attempted"] * 100)
                 if v["attempted"] else 0} for b, v in buckets.items()]
        return Response(data)


class TopicView(APIView):
    def get(self, request):
        records = SolveRecord.objects.filter(user=request.user)\
            .prefetch_related("problem__tags")
        agg = {}
        for r in records:
            for tag in r.problem.tags.all():
                a = agg.setdefault(tag.name, {"solved": 0, "attempted": 0, "time": 0})
                a["attempted"] += 1
                a["time"] += r.time_spent_minutes
                if r.status == "solved":
                    a["solved"] += 1
        data = [{
            "topic": name, "solved": v["solved"], "attempted": v["attempted"],
            "success_rate": round(v["solved"] / v["attempted"] * 100) if v["attempted"] else 0,
            "avg_time": round(v["time"] / v["attempted"]) if v["attempted"] else 0,
        } for name, v in sorted(agg.items())]
        return Response(data)


class InsightsView(APIView):
    """Evidence-based: only emits insights backed by tracked records."""

    def get(self, request):
        records = SolveRecord.objects.filter(user=request.user)
        total = records.count()
        insights = []
        if total == 0:
            return Response([])
        overall = records.filter(status="solved").count() / total * 100
        topic = TopicView().get(request).data
        topic = [t for t in topic if t["attempted"] >= 3]
        if topic:
            best = max(topic, key=lambda t: t["success_rate"])
            if best["success_rate"] > overall:
                insights.append({
                    "type": "strength",
                    "text": f"{best['topic']} is your strongest tracked topic at "
                            f"{best['success_rate']}% success."})
            slow = max(topic, key=lambda t: t["avg_time"])
            insights.append({
                "type": "time",
                "text": f"{slow['topic']} problems take longest on average "
                        f"({slow['avg_time']} min)."})
        return Response(insights)
