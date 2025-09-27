from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .eye_control_script import run_eye_control_script, stop_eye_control_script

@csrf_exempt
def eye_control_start(request):
    if request.method == 'POST':
        try:
            response_message = run_eye_control_script()
            return JsonResponse({"message": response_message })
        except Exception as e:
            return JsonResponse({
                "error": "Failed to start eye control",
                "details": str(e)
            }, status=500)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=400)

@csrf_exempt
def eye_control_stop(request):
    if request.method == 'POST':
        try:
            stop_eye_control_script()
            return JsonResponse({"message": "Eye control script stopped successfully"})
        except Exception as e:
            return JsonResponse({
                "error": "Failed to stop eye control",
                "details": str(e)
            }, status=500)
    else:
        return JsonResponse({"error": "Invalid request method"}, status=400)
    
