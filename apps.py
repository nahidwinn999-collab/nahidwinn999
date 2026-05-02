from django.apps import AppConfig
from django.contrib.auth.apps import AuthConfig

class ApplicationsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'Өтініштер'
    verbose_name = 'Өтініштер'

class AuthKazakhConfig(AuthConfig):
    verbose_name = 'Қолданушылар және рұқсаттар'