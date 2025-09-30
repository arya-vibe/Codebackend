from django.db import models
# from django.conf import settings
from django.db import models
from django.utils import timezone
from django.db.models.functions import Lower

# Create your models here.
class ServiceGroup(models.Model):
    name = models.CharField(max_length=255, unique=True)

    class Meta:
        verbose_name = "Service Group"
        verbose_name_plural = "Service Groups"

    def __str__(self):
        return self.name


class ServiceSubGroup(models.Model):
    group = models.ForeignKey(
        ServiceGroup,
        on_delete=models.CASCADE,
        related_name="subgroups"
    )
    name = models.CharField(max_length=255)

    class Meta:
        unique_together = ("group", "name")  # subgroup name unique inside a group
        verbose_name = "Service Sub Group"
        verbose_name_plural = "Service Sub Groups"

    def __str__(self):
        return f"{self.group.name} - {self.name}"



class Service(models.Model):
    service_name = models.CharField(max_length=255)

    # Foreign Keys
    service_group = models.ForeignKey(
        ServiceGroup,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="services"
    )
    service_sub_group = models.ForeignKey(
        ServiceSubGroup,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="services"
    )

    # Location info
    building = models.CharField(max_length=255, default="Unknown Building")
    floor = models.CharField(max_length=255, default="Ground Floor")
    unit = models.CharField(max_length=255, default="Unit 1")

    # Coordinates
    latitude = models.CharField(max_length=50, blank=True, null=True)
    longitude = models.CharField(max_length=50, blank=True, null=True)

    # Date + Time
    date = models.DateField(default=timezone.now)
    time = models.TimeField(default=timezone.now)

    # File attachment
    attachment = models.FileField(upload_to="attachments/", blank=True, null=True)

    # User info
    user_id = models.IntegerField(null=True, blank=True)
    username = models.CharField(max_length=150, null=True, blank=True)

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Service"
        verbose_name_plural = "Services"

    def __str__(self):
        return f"{self.service_name} - {self.building} - {self.unit}"


from django.db import models
from django.utils import timezone
from django.conf import settings

FREQUENCY_CHOICES = [
    ('Daily', 'Daily'),
    ('Weekly', 'Weekly'),
    ('Monthly', 'Monthly'),
]

PRIORITY_CHOICES = [
    ('Low', 'Low'),
    ('Medium', 'Medium'),
    ('High', 'High'),
]

LOCK_STATUS_CHOICES = [
    ('Locked', 'Locked'),
    ('Unlocked', 'Unlocked'),
]

INPUT_TYPE_CHOICES = [
    ('Input Box', 'Input Box'),
    ('Multiple Choice', 'Multiple Choice'),
    ('Checkbox', 'Checkbox'),
    ('Dropdown', 'Dropdown'),
]

from django.db import models
from django.utils import timezone

class Checklist(models.Model):
    name = models.CharField(max_length=255)
    frequency = models.CharField(max_length=20, choices=FREQUENCY_CHOICES, default='Daily')
    priority_level = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='Medium')
    start_date = models.DateField(default=timezone.now)
    end_date = models.DateField(default=timezone.now)
    service_sub_group = models.ForeignKey(
        "ServiceSubGroup",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="checklists"
    )
    weightage = models.IntegerField(default=0)

    # ✅ Ticket toggle
    create_ticket = models.BooleanField(default=False)

    # Assigned user as integer ID (not FK)
    ticket_assigned_to_id = models.BigIntegerField(blank=True, null=True)
    ticket_category = models.CharField(max_length=255, blank=True, null=True)
 # 🆕 Rating (1–5 typical)
    rating = models.PositiveSmallIntegerField(
        default=0,
        help_text="Rating out of 5"
    )

    # 🔑 User info (creator)
    created_by_id = models.BigIntegerField(null=True, blank=True)
    created_by_username = models.CharField(max_length=150, blank=True, null=True)

    def __str__(self):
        return self.name



class QuestionGroup(models.Model):
    checklist = models.ForeignKey(Checklist, related_name="groups", on_delete=models.CASCADE)
    name = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.checklist.name} - {self.name}"


class Question(models.Model):
    group = models.ForeignKey(QuestionGroup, related_name="questions", on_delete=models.CASCADE)
    question_text = models.TextField()
    input_type = models.CharField(max_length=50, choices=INPUT_TYPE_CHOICES, default='Input Box')
    mandatory = models.BooleanField(default=False)
    reading = models.BooleanField(default=False)
    help_text = models.CharField(max_length=255, blank=True, null=True)
    upload_required = models.BooleanField(default=False)
    multiple_choice_options = models.JSONField(blank=True, null=True)  # store options as JSON
    # work_status = models.CharField(max_length=20, choices=WORK_STATUS_CHOICES, blank=True, null=True)
    

    def __str__(self):
        return self.question_text


class Schedule(models.Model):
    checklist = models.ForeignKey(Checklist, related_name="schedules", on_delete=models.CASCADE)
    allowed_days = models.IntegerField(blank=True, null=True)
    allowed_hours = models.IntegerField(blank=True, null=True)
    allowed_minutes = models.IntegerField(blank=True, null=True)
    extension_days = models.IntegerField(blank=True, null=True)
    extension_hours = models.IntegerField(blank=True, null=True)
    extension_minutes = models.IntegerField(blank=True, null=True)

    # 🔑 Store supervisor IDs (list of central user_ids)
    supervisor_ids = models.JSONField(blank=True, null=True)  

    supplier = models.CharField(max_length=255, blank=True, null=True)
    lock_overdue_status = models.CharField(max_length=20, choices=LOCK_STATUS_CHOICES, blank=True, null=True)
    multi_slot_type = models.CharField(max_length=20, blank=True, null=True)  # Minutes, Hours, Day, Month
    every_minute = models.BooleanField(default=True)
    start_minute = models.IntegerField(blank=True, null=True)
    end_minute = models.IntegerField(blank=True, null=True)

    def __str__(self):
        return f"Schedule for {self.checklist.name}"
    
class ChecklistAssociation(models.Model):
    checklist = models.ForeignKey(
        Checklist,
        related_name="associations",
        on_delete=models.CASCADE
    )
    service_name = models.CharField(max_length=255)  # or FK to a Service model if you already have one
    assigned_user_id = models.IntegerField(
        null=True,
        blank=True,
        help_text="Store single user ID instead of ManyToMany"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        users = ", ".join([u.username for u in self.assigned_users.all()])
        return f"{self.service_name} -> User ID: {self.assigned_user_id or 'None'}"


TASK_STATUS_CHOICES = [
    ('Pending', 'Pending'),
    ('Completed', 'Completed'),
    ('Overdue', 'Overdue'),
] 


class Task(models.Model):
    service = models.ForeignKey("Service", on_delete=models.CASCADE, related_name="tasks")
    checklist = models.ForeignKey("Checklist", on_delete=models.CASCADE, related_name="tasks")
    
    status = models.CharField(max_length=20, choices=TASK_STATUS_CHOICES, default="Pending")
    
    # Assigned user info (not FK to central user DB for flexibility)
    assigned_to_id = models.BigIntegerField(null=True, blank=True)
    assigned_to_name = models.CharField(max_length=150, null=True, blank=True)
    
    start_date = models.DateTimeField(default=timezone.now)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.service.service_name} - {self.checklist.name} ({self.status})" 
    

class StockItem(models.Model):
    # Basic Information
    inventory_type = models.BooleanField(default=False)  # Yes/No
    criticality = models.BooleanField(default=False)     # Yes/No
    min_order_level = models.IntegerField(null=True, blank=True)
    unit = models.CharField(max_length=50, null=True, blank=True)
    expiry_date = models.DateField(null=True, blank=True)
    category = models.CharField(max_length=100, null=True, blank=True)

    # Tax Section + Asset Details
    asset_name = models.CharField(max_length=150, null=True, blank=True)
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=100, unique=True)
    serial_number = models.CharField(max_length=100, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=0)
    cost = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)

    group = models.CharField(max_length=100, null=True, blank=True)
    subgroup = models.CharField(max_length=100, null=True, blank=True)
    min_stock_level = models.IntegerField(null=True, blank=True)

    sac_hsn_code = models.CharField(max_length=50, null=True, blank=True)
    sgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    igst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)

    # Auto
    status = models.BooleanField(default=True)  # Active/Inactive
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.code})"
 
class Stock(models.Model):
    name = models.CharField(max_length=150)
    group = models.CharField(max_length=100, null=True, blank=True)
    subgroup = models.CharField(max_length=100, null=True, blank=True)
    description = models.TextField(null=True, blank=True)

    rate = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    available_quantity = models.PositiveIntegerField(default=0)
    min_stock_level = models.PositiveIntegerField(null=True, blank=True)
    max_stock_level = models.PositiveIntegerField(null=True, blank=True)

    status = models.BooleanField(default=True)  # Active/Inactive
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.name} ({self.available_quantity})" 
    
class GRN(models.Model):
    purchase_order = models.CharField(max_length=100, blank=True, null=True)
    supplier = models.CharField(max_length=255)
    payment_mode = models.CharField(max_length=50, blank=True, null=True)
    invoice_number = models.CharField(max_length=100, blank=True, null=True)
    invoice_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    invoice_date = models.DateField(blank=True, null=True)
    posting_date = models.DateField(blank=True, null=True)
    related_to = models.CharField(max_length=255, blank=True, null=True)
    other_expense = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    loading_expense = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    adjustment_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"GRN {self.id} - {self.supplier}"


class GRNItem(models.Model):
    grn = models.ForeignKey(GRN, related_name="items", on_delete=models.CASCADE)
    inventory_type = models.CharField(max_length=255)
    expected_quantity = models.IntegerField(default=0)
    received_quantity = models.IntegerField(default=0)
    approved_quantity = models.IntegerField(default=0)
    rejected_quantity = models.IntegerField(default=0)
    rate = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    cgst_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    sgst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    sgst_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    igst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    igst_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    batch_no = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.inventory_type} (Batch {self.batch_no})" 
    


class GDN(models.Model):
    """Gate Dispatch Note (Main Table)"""
    gdn_date = models.DateField()
    description = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-gdn_date']

    def __str__(self):
        return f"GDN {self.id} - {self.gdn_date}"


class GDNItem(models.Model):
    """Items inside a GDN (connected to StockItem by ID only)"""
    gdn = models.ForeignKey(GDN, related_name="items", on_delete=models.CASCADE)
    stock_item_id = models.IntegerField()   # comes from Stock microservice
    quantity = models.PositiveIntegerField(default=1)
    
    PURPOSE_CHOICES = [
        ("issue", "Issue"),
        ("transfer", "Transfer"),
        ("return", "Return"),
    ]
    purpose = models.CharField(max_length=20, choices=PURPOSE_CHOICES)

    comments = models.TextField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Item {self.stock_item_id} in GDN {self.gdn.id}"



# class UserDatabase(models.Model):
#     user_id   = models.IntegerField()
#     username  = models.CharField(max_length=150, unique=True, null=True)  
#     db_name   = models.CharField(max_length=100)
#     db_user   = models.CharField(max_length=100)
#     db_password = models.CharField(max_length=100)
#     db_host   = models.CharField(max_length=100, default='localhost')
#     db_port   = models.CharField(max_length=10, default='5432')
#     db_type   = models.CharField(
#         max_length=20,
#         choices=[('self_hosted', 'Self Hosted'), ('client_hosted', 'Client Hosted')],
#         default='self_hosted'
#     )

#     class Meta:
#         constraints = [
#             models.UniqueConstraint(
#                 Lower('username'),
#                 name='uniq_userdatabase_username_ci'
#             )
#         ]

#     def __str__(self):
#         return f"[{self.username}] {self.db_name}@{self.db_host}:{self.db_port}"