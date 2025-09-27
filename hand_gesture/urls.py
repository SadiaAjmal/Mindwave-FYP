from django.urls import path
from .views import hand_control_start, hand_control_stop

urlpatterns = [
    path('hand_control/start', hand_control_start, name='hand_control_start'),
    path('hand_control/stop', hand_control_stop, name='hand_control_stop'),
]