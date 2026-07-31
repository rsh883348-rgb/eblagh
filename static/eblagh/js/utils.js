/**
 * EBLAGH V2 - Utilities
 * يحتوي على الدوال المساعدة مع حماية كاملة ضد الأخطاء (Null Safety)
 */

export function initLiveClock() {
    const clockElement = document.getElementById('live-clock');
    if (!clockElement) return; // حماية ضد الأخطاء إذا لم يكن العنصر موجوداً في الصفحة

    const update = () => {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString('ar-SA');
    };

    update();
    setInterval(update, 1000);
}