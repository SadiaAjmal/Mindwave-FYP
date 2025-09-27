# hand_gesture_app/views.py
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .hand_control_script import run_hand_control_script, stop_hand_control_script

@csrf_exempt
def hand_control_start(request):
    if request.method == 'POST':
        try:
            run_hand_control_script()
            return JsonResponse({"message": "Hand control started successfully"})
        except Exception as e:
            return JsonResponse({
                "error": "Failed to start hand control",
                "details": str(e)
            }, status=500)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=400)

@csrf_exempt
def hand_control_stop(request):
    if request.method == 'POST':
        try:
            stop_hand_control_script()
            return JsonResponse({"message": "Hand control stopped successfully"})
        except Exception as e:
            return JsonResponse({
                "error": "Failed to stop hand control",
                "details": str(e)
            }, status=500)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=400)
    