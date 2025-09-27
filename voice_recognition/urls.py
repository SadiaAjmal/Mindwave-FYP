
from django.urls import path
from .views import voice_control_start, voice_control_stop

urlpatterns = [
    path('voice_control/start', voice_control_start, name='voice_control_start'),
    path('voice_control/stop', voice_control_stop, name='voice_control_stop'),
]