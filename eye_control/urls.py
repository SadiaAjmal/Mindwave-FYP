"""from django.urls import path
from . views import eye_control_start


urlpatterns = [
    path('eye_control/start', eye_control_start , name='eye_control_start')
]"""

from django.urls import path
from .views import eye_control_start, eye_control_stop

urlpatterns = [
    path('eye_control/start', eye_control_start, name='eye_control_start'),
    path('eye_control/stop', eye_control_stop, name='eye_control_stop'),
]