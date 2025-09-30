from django.urls import path, include
from rest_framework.routers import DefaultRouter
from django.conf import settings
from django.conf.urls.static import static
from .views import (
    ChecklistViewSet, TaskViewSet, StockItemViewSet, StockViewSet, 
    GRNViewSet, GDNViewSet, ChecklistAssociationViewSet, 
    RegisterDBByClientAPIView, ServiceViewSet, ServiceGroupViewSet,ServiceSubGroupViewSet,
)

# Router for ViewSets
router = DefaultRouter()
router.register(r'services', ServiceViewSet, basename="services")
router.register(r'service-groups', ServiceGroupViewSet, basename="service-groups")
router.register(r'service-sub-groups', ServiceSubGroupViewSet, basename="service-sub-groups")
router.register(r'checklist', ChecklistViewSet, basename='checklist')
router.register(r"tasks", TaskViewSet, basename="task")
router.register(r'stock-items', StockItemViewSet, basename='stock-items')
router.register(r'stocks', StockViewSet, basename='stocks')
router.register(r'grn', GRNViewSet, basename='grn') 
router.register(r"gdn", GDNViewSet, basename="gdn")
router.register(r'checklist-associations', ChecklistAssociationViewSet, basename='checklist-association')



urlpatterns = [
    path('', include(router.urls)),  # All DRF router endpoints
    path("register_db/", RegisterDBByClientAPIView.as_view(), name="register-db")
]

# Serve media/static in debug mode
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
