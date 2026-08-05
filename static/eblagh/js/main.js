/**
 * EBLAGH V2 - Main Entry Point
 * ملف التشغيل المركزي لتهيئة النظام وتشغيل الوحدات
 */
import { initSplashScreen } from './splash.js';
import { initLiveClock } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('EBLAGH National Platform V2: Core Initialized.');
    
    // تشغيل الوحدات الأساسية المتاحة حالياً
    initSplashScreen();
    initLiveClock();
});