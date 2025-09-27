from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .voice_control_script import run_voice_control_script, stop_voice_control_script
import threading

# Lock to prevent concurrent starts
voice_lock = threading.Lock()

@csrf_exempt
def voice_control_start(request):
    if request.method != 'POST':
        return JsonResponse({"error": "Invalid request method"}, status=400)
    
    with voice_lock:
        try:
            response_message = run_voice_control_script()
            return JsonResponse({"message": response_message})
        except Exception as e:
            return JsonResponse({
                "error": "Failed to start voice control",
                "details": str(e)
            }, status=500)

@csrf_exempt
def voice_control_stop(request):
    if request.method != 'POST':
        return JsonResponse({"error": "Invalid request method"}, status=400)
    
    with voice_lock:
        try:
            response_message = stop_voice_control_script()
            return JsonResponse({"message": response_message})
        except Exception as e:
            return JsonResponse({
                "error": "Failed to stop voice control",
                "details": str(e)
            }, status=500)
        