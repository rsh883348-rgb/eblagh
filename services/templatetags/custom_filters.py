from django import template

register = template.Library()

@register.filter(name='filter_by_branch')
def filter_by_branch(services, branch_name):
    """فلتر مخصص لتصفية الخدمات بناءً على اسم الفرع"""
    if branch_name:
        return services.filter(branch__name__icontains=branch_name)
    return services