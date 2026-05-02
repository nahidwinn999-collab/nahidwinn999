from django.contrib import admin
from django.urls import path, include

admin.site.site_header = "Tugyl әкімшілігі"
admin.site.site_title = "Tugyl"
admin.site.index_title = "Басқару панелі"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('applications.urls')),
]