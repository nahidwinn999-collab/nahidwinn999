from django.contrib import admin
from .models import Application


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'user', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('title', 'description', 'user__username')
    readonly_fields = ('created_at', 'user')
    ordering = ('-created_at',)

    actions = ['mark_in_progress', 'mark_done']

    @admin.action(description='Таңдалған өтініштерді "Қаралуда" деп белгілеу')
    def mark_in_progress(self, request, queryset):
        queryset.update(status='in_progress')

    @admin.action(description='Таңдалған өтініштерді "Аяқталды" деп белгілеу')
    def mark_done(self, request, queryset):
        queryset.update(status='done')