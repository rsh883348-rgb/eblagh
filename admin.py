from django.contrib import admin
from .models import Report

# التسجيل باستخدام المزخرف فقط
@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('title', 'description', 'location')

    # ربط ملف الـ CSS الجمالي المخصص
    class Media:
        css = {
            'all': ('eblagh/css/admin_custom.css',)
        }