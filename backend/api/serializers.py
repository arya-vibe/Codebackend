from rest_framework import serializers 
from .models import Service, ServiceGroup, ServiceSubGroup
from .models import Checklist, QuestionGroup, Question, Schedule,Task,StockItem,Stock,GRN, GRNItem,GDNItem, GDN,ChecklistAssociation
# from softservice.db_router import get_current_tenant


class ServiceSubGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceSubGroup
        fields = ["id", "name"]


class ServiceGroupSerializer(serializers.ModelSerializer):
    subgroups = serializers.ListField(
        child=serializers.CharField(max_length=255),
        write_only=True
    )
    subgroups_data = ServiceSubGroupSerializer(many=True, read_only=True, source="subgroups")

    class Meta:
        model = ServiceGroup
        fields = ["id", "name", "subgroups", "subgroups_data"]

    def create(self, validated_data):
        subgroup_names = validated_data.pop("subgroups", [])
        service_group = ServiceGroup.objects.create(**validated_data)
        for name in subgroup_names:
            ServiceSubGroup.objects.create(group=service_group, name=name)
        return service_group



class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = [
            "id",
            "question_text",
            "input_type",
            "mandatory",
            "reading",
            "help_text",
            "upload_required",
            "multiple_choice_options",
            # "work_status",
        ]


class QuestionGroupSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, required=False)

    class Meta:
        model = QuestionGroup
        fields = ["id", "name", "questions"]


class ScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Schedule
        fields = [
            "id",
            "allowed_days",
            "allowed_hours",
            "allowed_minutes",
            "extension_days",
            "extension_hours",
            "extension_minutes",
            "supervisor_ids",
            "supplier",
            "lock_overdue_status",
            "multi_slot_type",
            "every_minute",
            "start_minute",
            "end_minute",
        ]


class ChecklistSerializer(serializers.ModelSerializer):
    service_sub_group = ServiceSubGroupSerializer(read_only=True)
    service_sub_group_id = serializers.PrimaryKeyRelatedField(
        queryset=ServiceSubGroup.objects.all(),
        source="service_sub_group",
        write_only=True
    )
    groups = QuestionGroupSerializer(many=True, required=False)
    schedules = ScheduleSerializer(many=True, required=False)

    created_by_id = serializers.IntegerField(read_only=True)
    created_by_username = serializers.CharField(read_only=True)

    class Meta:
        model = Checklist
        fields = [
            "id",
            "name",
            "frequency",
            "priority_level",
            "start_date",
            "end_date",
            "service_sub_group",
            "service_sub_group_id",
            "weightage",
            "create_ticket",
            "created_by_id",
            "created_by_username",
            "groups",
            "schedules",
        ]

    def create(self, validated_data):
        request = self.context.get("request")
        user = getattr(request, "user", None)

        groups_data = validated_data.pop("groups", [])
        schedules_data = validated_data.pop("schedules", [])

        # Auto-fill created_by
        if user and user.is_authenticated:
            validated_data["created_by_id"] = getattr(user, "id", None)
            validated_data["created_by_username"] = getattr(user, "username", None)

        checklist = Checklist.objects.create(**validated_data)

        # Handle groups & nested questions
        for group_data in groups_data:
            questions_data = group_data.pop("questions", [])
            group = QuestionGroup.objects.create(checklist=checklist, **group_data)
            for q_data in questions_data:
                Question.objects.create(group=group, **q_data)

        # Handle schedules
        for sched_data in schedules_data:
            Schedule.objects.create(checklist=checklist, **sched_data)

        return checklist 
    
class ChecklistAssociationSerializer(serializers.ModelSerializer):
    assigned_usernames = serializers.SerializerMethodField()

    class Meta:
        model = ChecklistAssociation
        fields = [
            "id",
            "checklist",
            "service_name",
            "assigned_users",
            "assigned_usernames",
            "created_at",
        ]

    def get_assigned_usernames(self, obj):
        return [user.username for user in obj.assigned_users.all()]
    
class TaskSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source="service.service_name", read_only=True)
    checklist_name = serializers.CharField(source="checklist.name", read_only=True)

    class Meta:
        model = Task
        fields = [
            "id",
            "service",
            "service_name",
            "checklist",
            "checklist_name",
            "status",
            "assigned_to_id",
            "assigned_to_name",
            "start_date",
            "created_at",
            "updated_at",
        ] 

class StockItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockItem
        fields = '__all__' 

class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = '__all__' 

class GRNItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = GRNItem
        fields = "__all__"
        extra_kwargs = {"grn": {"read_only": True}}  # handled by parent


class GRNSerializer(serializers.ModelSerializer):
    items = GRNItemSerializer(many=True)

    class Meta:
        model = GRN
        fields = "__all__"

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        grn = GRN.objects.create(**validated_data)
        for item in items_data:
            GRNItem.objects.create(grn=grn, **item)
        return grn

    def update(self, instance, validated_data):
        items_data = validated_data.pop("items", [])
        
        # Update GRN fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # Refresh items (simpler: delete & recreate)
        instance.items.all().delete()
        for item in items_data:
            GRNItem.objects.create(grn=instance, **item)

        return instance




class GDNItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = GDNItem
        fields = ['id', 'stock_item_id', 'quantity', 'purpose', 'comments']


class GDNSerializer(serializers.ModelSerializer):
    items = GDNItemSerializer(many=True)

    class Meta:
        model = GDN
        fields = ['id', 'gdn_date', 'description', 'items']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        gdn = GDN.objects.create(**validated_data)
        for item_data in items_data:
            GDNItem.objects.create(gdn=gdn, **item_data)
        return gdn

    def update(self, instance, validated_data):
        items_data = validated_data.pop('items', None)
        instance.gdn_date = validated_data.get('gdn_date', instance.gdn_date)
        instance.description = validated_data.get('description', instance.description)
        instance.save()

        if items_data is not None:
            instance.items.all().delete()  # reset items
            for item_data in items_data:
                GDNItem.objects.create(gdn=instance, **item_data)

        return instance
