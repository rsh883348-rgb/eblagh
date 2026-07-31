/**
 * EBLAGH V2 - Splash Screen Manager
 * يدير شاشة الترحيب مع تأثيرات Fade و Zoom والانتقال السلس
 */
import { CONFIG } from './config.js';

export function initSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('enter-platform-btn');

    if (!splashScreen) return;

    // التحقق من حالة الجلسة السابقة
    const isShown = sessionStorage.getItem(CONFIG.SESSION_KEY);

    if (isShown === 'true') {
        // إخفاء فوري إذا تم الدخول مسبقاً في هذه الجلسة
        splashScreen.style.display = 'none';
        return;
    }

    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            // تفعيل تأثير الخروج والانتقال المتطور
            splashScreen.classList.add('hidden');
            sessionStorage.setItem(CONFIG.SESSION_KEY, 'true');

            // إزالة العنصر تماماً من الـ DOM بعد انتهاء حركة الـ Transition
            setTimeout(() => {
                splashScreen.style.display = 'none';
            }, CONFIG.ANIMATION_DURATION);
        });
    }
}