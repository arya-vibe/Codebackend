# backend/multitenancy.py

def _ensure_alias_ready(tenant):
    # your tenant logic here
    return tenant

def _get_tenant_from_request(request):
    # for now, just return a default tenant
    return "default"
