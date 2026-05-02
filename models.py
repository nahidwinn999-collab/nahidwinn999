from django.db import models
from django.contrib.auth.models import User


class Application(models.Model):
    STATUS_CHOICES = [
        ('new', 'Жаңа'),
        ('in_progress', 'Қаралуда'),
        ('done', 'Аяқталды'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField("Тақырыбы", max_length=255)
    description = models.TextField("Сипаттамасы")
    status = models.CharField("Күйі", max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField("Құрылған уақыты", auto_now_add=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = 'Өтініш'
        verbose_name_plural = 'Өтініштер'