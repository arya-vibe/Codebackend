from __future__ import annotations

import logging
import os
from io import StringIO

from django.conf import settings
from django.core.management import call_command
from django.db import connections

from rest_framework import viewsets, permissions, exceptions, status
from rest_framework.decorators import action
from rest_framework.parsers import JSONParser
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.db_router import set_current_tenant
from backend.multitenancy import _ensure_alias_ready, _get_tenant_from_request
from .utils import ensure_alias_for_client
from .models import Service, ServiceGroup, Checklist, Task, StockItem, Stock, GRN, GDN, ChecklistAssociation, ServiceSubGroup
from .serializers import (
    ServiceSerializer,
    ServiceGroupSerializer,
    ChecklistSerializer,
    TaskSerializer,
    StockItemSerializer,
    StockSerializer,
    GRNSerializer,
    GDNSerializer,
    ChecklistAssociationSerializer,
    ServiceSubGroupSerializer
)

logger = logging.getLogger("backend.api")
tax_logger = logging.getLogger("backend.taxonomy")
bundle_logger = logging.getLogger("backend.bundle")


class RouterTenantContextMixin(APIView):
    """
    Dynamically sets the tenant database based on the 'X-Tenant-Username' header
    before any serializer or query runs.
    """
    def initial(self, request, *args, **kwargs):
        client_username = request.headers.get("X-Tenant-Username")

        if not client_username:
            raise exceptions.AuthenticationFailed("X-Tenant-Username header is required for tenant resolution.")

        try:
            alias = ensure_alias_for_client(client_username=client_username)
            set_current_tenant(alias)
        except Exception as e:
            logger.exception(f"Failed to set tenant for '{client_username}'")
            raise exceptions.APIException(f"Could not set up tenant DB: {e}")
        
        return super().initial(request, *args, **kwargs)

    def finalize_response(self, request, response, *args, **kwargs):
        try:
            return super().finalize_response(request, response, *args, **kwargs)
        finally:
            set_current_tenant(None)


class TenantSerializerContextMixin:
    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        alias = _ensure_alias_ready(_get_tenant_from_request(self.request))
        ctx["alias"] = alias
        ctx["request"] = self.request
        return ctx


class _TenantDBMixin:
    def _alias(self) -> str:
        return _ensure_alias_ready(_get_tenant_from_request(self.request))




class RegisterDBByClientAPIView(APIView):
    authentication_classes = []
    permission_classes = []
    parser_classes = [JSONParser]

    def post(self, request):
        logger = logging.getLogger("api.utils")
        client_id = (request.data or {}).get("client_id")
        client_username = (request.data or {}).get("client_username")

        if not client_id and not client_username:
            return Response({"detail": "Provide client_id or client_username."}, status=400)

        try:
            alias = ensure_alias_for_client(
                client_id=int(client_id) if str(client_id).isdigit() else None,
                client_username=client_username if not client_id else None,
            )

            if settings.DEBUG or str(os.getenv("ASSET_AUTO_MIGRATE", "0")) == "1":
                out = StringIO()
                call_command("migrate", "api", database=alias, interactive=False, verbosity=1, stdout=out)
                logger.info("Migrated app 'api' on %s\n%s", alias, out.getvalue())

            try:
                connections[alias].close()
            except Exception:
                pass

            return Response({"detail": "Alias ready", "alias": alias}, status=201)

        except Exception as e:
            logger.exception("RegisterDBByClient failed")
            return Response({"detail": str(e)}, status=400)

# -------------------------------------------------------------------
# ViewSets
# -------------------------------------------------------------------
class ServiceGroupViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = ServiceGroup.objects.all()
    serializer_class = ServiceGroupSerializer

    @action(detail=True, methods=['post'], url_path='add-subgroups')
    def add_subgroups(self, request, pk=None):
        """Adds new subgroups to an existing service group."""
        service_group = self.get_object()
        subgroup_names = request.data.get('subgroups', [])

        if not isinstance(subgroup_names, list) or not all(isinstance(n, str) for n in subgroup_names):
            return Response(
                {"error": "subgroups must be a list of strings."},
                status=status.HTTP_400_BAD_REQUEST
            )

        for name in subgroup_names:
            ServiceSubGroup.objects.get_or_create(group=service_group, name=name)

        serializer = self.get_serializer(service_group)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], url_path='remove-subgroups')
    def remove_subgroups(self, request, pk=None):
        """Removes subgroups from an existing service group."""
        service_group = self.get_object()
        subgroup_names = request.data.get('subgroups', [])

        if not isinstance(subgroup_names, list) or not all(isinstance(n, str) for n in subgroup_names):
            return Response(
                {"error": "subgroups must be a list of strings."},
                status=status.HTTP_400_BAD_REQUEST
            )

        ServiceSubGroup.objects.filter(group=service_group, name__in=subgroup_names).delete()

        serializer = self.get_serializer(service_group)
        return Response(serializer.data)

class ServiceSubGroupViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = ServiceSubGroup.objects.all()
    serializer_class = ServiceSubGroupSerializer

class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer

class ChecklistViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = Checklist.objects.all()
    serializer_class = ChecklistSerializer


class ChecklistAssociationViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = ChecklistAssociation.objects.all().order_by("-id")
    serializer_class = ChecklistAssociationSerializer
    permission_classes = [permissions.IsAuthenticated]


class TaskViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = Task.objects.all().order_by("-start_date")
    serializer_class = TaskSerializer


class StockItemViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = StockItem.objects.all()
    serializer_class = StockItemSerializer


class StockViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = Stock.objects.all()
    serializer_class = StockSerializer


class GRNViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = GRN.objects.all().order_by("-created_at")
    serializer_class = GRNSerializer


class GDNViewSet(RouterTenantContextMixin, viewsets.ModelViewSet):
    queryset = GDN.objects.all().order_by('-gdn_date')
    serializer_class = GDNSerializer
