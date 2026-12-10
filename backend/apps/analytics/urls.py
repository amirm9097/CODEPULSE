from django.urls import path
from .views import OverviewView, DifficultyView, TopicView, InsightsView

urlpatterns = [
    path("overview/", OverviewView.as_view()),
    path("difficulty/", DifficultyView.as_view()),
    path("topics/", TopicView.as_view()),
    path("insights/", InsightsView.as_view()),
]
