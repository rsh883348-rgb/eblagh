from django.contrib import admin
from django.urls import path
from eblagh.views import eblagh_dashboard_view

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', eblagh_dashboard_view, name='eblagh_home'),       # توجيه الجذر الرئيسي مباشرة للوحة التحكم
    path('eblagh/', eblagh_dashboard_view, name='eblagh_dashboard'), # المسار الاحتياطي
]