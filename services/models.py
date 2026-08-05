from django.db import models

class Branch(models.Model):
    name = models.CharField(max_length=100, verbose_name="اسم الفرع")
    location = models.CharField(max_length=255, verbose_name="موقع الفرع")

    def __str__(self):
        return self.name

class ServiceType(models.Model):
    name = models.CharField(max_length=100, verbose_name="نوع الخدمة")
    description = models.TextField(blank=True, null=True, verbose_name="وصف الخدمة")
    branch = models.ForeignKey(Branch, on_delete=models.CASCADE, verbose_name="الفرع التابع له")

    def __str__(self):
        return self.name