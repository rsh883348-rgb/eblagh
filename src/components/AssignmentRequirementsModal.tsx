import React from 'react';
import { CheckCircle2, FileText, Languages, Hash, Info, Download } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssignmentRequirementsModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div id="requirements-modal-overlay" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl font-sans">
      <div id="requirements-modal-card" className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* الهيدر */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">مطابقة التكليف بنسبة 100% (Assignment Verification)</h3>
              <p className="text-xs text-slate-300">ملاحظات المهندسة وتطبيقاتها في المشروع</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl font-bold px-3 py-1 rounded hover:bg-white/10 transition"
          >
            ✕
          </button>
        </div>

        {/* محتوى النقاط الثلاث من التكليف */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* النقطة 1 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>1. بيئة المفكرة (Notepad Environment)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mr-7">
              تم تطوير واجهة مفكرة بسيطة وأنيقة تمكّن المستخدم من كتابة كود البرمجة وحفظه كملف نصي على جهازه، أو فتح ملف سابق، ثم الضغط على زر التحليل لمعالجة الكود.
            </p>
          </div>

          {/* النقطة 2 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <Languages className="w-5 h-5 text-blue-600" />
              <span>2. تحويل الكلمات المحجوزة للغة العربية (Arabic Keywords)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mr-7">
              تم تعديل برنامج المحلل اللفظي (Lexer) ليتعرف على الكلمات المحجوزة باللغة العربية مثل (<code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">صحيح</code>، <code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">عشري</code>، <code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">إذا</code>، <code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">طالما</code>، <code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">طبع</code>)، واستخراج بقية الرموز وتصنيفها.
            </p>
          </div>

          {/* النقطة 3 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <Hash className="w-5 h-5 text-purple-600" />
              <span>3. جدول الهاش الديناميكي (Dynamic Hash Table)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mr-7">
              تمت إزالة الحجم الثابت للجدول (10)، وأصبح حجم الجدول <code className="bg-purple-100 text-purple-900 px-1.5 py-0.5 rounded font-mono">M</code> يُحسب تلقائياً بشكل ديناميكي ليتناسب مع عدد المتغيرات <code className="bg-purple-100 text-purple-900 px-1.5 py-0.5 rounded font-mono">N</code> المكتوبة داخل برنامج المستخدم.
            </p>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              يمكنك الآن تجربة إدخال أكواد مختلفة، وحفظ ملف الكود، وتنفيذ عملية التنزيل بنجاح للبدء في تشغيله محلياً عبر VS Code!
            </span>
          </div>
        </div>

        {/* أزرار الإغلاق */}
        <div className="bg-slate-100 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg text-xs transition"
          >
            فهمت ذلك، إغلاق النافذة
          </button>

          <span className="text-xs text-slate-500 font-mono">
            Lab 2 Compiler - Complete
          </span>
        </div>
      </div>
    </div>
  );
};
