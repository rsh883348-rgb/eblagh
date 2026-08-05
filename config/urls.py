"""
URL configuration for config project.
"""
from django.contrib import admin
from django.urls import path
from eblagh import views  # استدعاء ملف الـ views من تطبيق eblagh

urlpatterns = [
    path('admin/', admin.site.urls),
    path('eblagh/', views.eblagh_dashboard_view, name='eblagh_dashboard'),  # ربط مسار eblagh بالدالة الصحيحة
]