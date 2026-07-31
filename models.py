from django.db import models

class Report(models.Model):
    STATUS_CHOICES = [
        ('pending', 'قيد الانتظار'),
        ('in_progress', 'قيد المعالجة'),
        ('resolved', 'تم الحل'),
        ('rejected', 'مرفوض'),
    ]

    title = models.CharField(max_length=200, verbose_name="عنوان البلاغ")
    description = models.TextField(verbose_name="تفاصيل البلاغ")
    location = models.CharField(max_length=255, verbose_name="الموقع / العنوان")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاريخ الإبلاغ")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending', verbose_name="حالة البلاغ")

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "بلاغ"
        verbose_name_plural = "البلاغات"