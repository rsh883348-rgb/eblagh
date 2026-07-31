from datetime import datetime
from django.shortcuts import render
from django.utils.text import slugify


def eblagh_dashboard_view(request):
    """
    منصة إبلاغ الوطنية الذكية - وحدة التحكم والتحليلات السيادية المتقدمة
    ملف العرض الرئيسي للعمليات والترصد الإداري والأمني
    """

    # =========================================================================
    # 1. المتغيرات المحلية والأساسية للمنصة السيادية
    # =========================================================================

    platform_name = "منصة إبلاغ الوطنية الذكية"
    country = "الجمهورية اليمنية"
    city = "صنعاء"

    current_time = datetime.now()

    total_reports = 1420
    pending_reports = 315
    resolved_reports = 1028
    rejected_reports = 77

    security_level = "مرتفع"
    system_status = "جاهز"
    system_version = "Version 2.0"

    raw_title = "منصة إبلاغ الوطنية الذكية"

    raw_description = """
    منصة سيادية متخصصة باستقبال البلاغات 
    الأمنية والإدارية والإنسانية بكفاءة عالية، 
    معتمدة على أحدث المعايير البرمجية والأمنية.
    """

    slogan = "بلاغك يصل بأمان وسرية تامة"

    # =========================================================================
    # 2. هيكل البيانات الخام للبلاغات (Raw Reports Database Mock)
    # =========================================================================

    reports = [
        {
            "id": 101,
            "title": "بلاغ أمني عاجل في السنترال المركزي",
            "location": "صنعاء",
            "status": "pending",
            "priority": 1,
            "description": "رصد انقطاع مفاجئ في إشارات الاتصالات وتوقف مسارات البيانات في القطاع الشمالي والسنترال الرئيسي.",
        },
        {
            "id": 102,
            "title": "بلاغ مروري على الخط الطويل",
            "location": "إب",
            "status": "resolved",
            "priority": 2,
            "description": "تكدس مروري ناتج عن عطل فني في إحدى الشاحنات الثقيلة وتم التعامل معه ميدانياً وفتح الطريق.",
        },
        {
            "id": 103,
            "title": "بلاغ صحي وطوارئ بيئية",
            "location": "تعز",
            "status": "in_progress",
            "priority": 1,
            "description": "طلب توجيه فرق الإسناد الطبي السريع للتعامل مع الحالة الطارئة المرصودة في المحافظة والتنسيق مع الجهات.",
        },
        {
            "id": 104,
            "title": "بلاغ خدمي وبنية تحتية",
            "location": "الحديدة",
            "status": "rejected",
            "priority": 3,
            "description": "تقرير دوري يوضح حالة الشبكات الخدمية ومتابعة خطوط التوزيع الرئيسية للطاقة الكهربائية والمياه.",
        },
    ]

    # =========================================================================
    # 3. معالجة البيانات عبر الشروط والحلقات (Business Logic Processing)
    # =========================================================================

    high_reports = 0

    for report in reports:
        # معالجة حالة البلاغ (Status) وتعيين الألوان والشارات السيادية للمنصة
        if report["status"] == "pending":
            report["badge"] = "قيد الانتظار"
            report["color"] = "#D4AF37"
        elif report["status"] == "resolved":
            report["badge"] = "تم الحل"
            report["color"] = "#00C853"
        elif report["status"] == "in_progress":
            report["badge"] = "قيد المعالجة"
            report["color"] = "#42A5F5"
        else:
            report["badge"] = "مرفوض"
            report["color"] = "#EF5350"

        # معالجة مستوى الأولوية (Priority) وتجميع الإحصائيات العامة
        if report["priority"] == 1:
            report["priority_name"] = "عالية"
            high_reports += 1
        elif report["priority"] == 2:
            report["priority_name"] = "متوسطة"
        else:
            report["priority_name"] = "منخفضة"

        # توظيف دوال التحويل والفلاتر بشكل وظيفي داخل الكود والمشروع
        report["formatted_title"] = report["title"].title()
        report["slug"] = slugify(report["title"])
        report["short_desc"] = report["description"].strip()[:42] + "..."

    # =========================================================================
    # 4. تجميع القاموس النهائي وإرساله للقالب (Context Dictionary)
    # =========================================================================

    context = {
        # بيانات النظام الأساسية والتشغيلية
        "platform_name": platform_name,
        "country": country,
        "city": city,
        "current_time": current_time,
        "system_version": system_version,
        "security_level": security_level,
        "system_status": system_status,
        
        # الإحصائيات والأرقام القياسية الشاملة
        "total_reports": total_reports,
        "pending_reports": pending_reports,
        "resolved_reports": resolved_reports,
        "rejected_reports": rejected_reports,
        "high_reports": high_reports,
        
        # قائمة البلاغات المعالجة والجاهزة للعرض
        "reports": reports,
        
        # بيانات النصوص والفلاتر المتقدمة للمحاضرة
        "raw_title": raw_title,
        "raw_description": raw_description,
        "slogan": slogan,
        "system_code": "EBLAGH National Platform",
        "empty_text": "",
        "none_value": None,
        "number_value": 15890,
        "float_value": 1578.35,
        "current_year": current_time.year,
    }

    return render(request, "admin/base_site.html", context)