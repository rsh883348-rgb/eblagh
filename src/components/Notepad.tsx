import React, { useRef } from 'react';
import { Play, FileCode, Save, FolderOpen, RotateCcw, FileText, CheckCircle2 } from 'lucide-react';

interface NotepadProps {
  code: string;
  setCode: (code: string) => void;
  onAnalyze: () => void;
  onLoadPreset: (presetKey: string) => void;
}

export const Notepad: React.FC<NotepadProps> = ({
  code,
  setCode,
  onAnalyze,
  onLoadPreset,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // لحساب عدد السطور والكلمات
  const linesCount = code.split('\n').length;
  const charCount = code.length;

  // حفظ الكود كملف نصي (.txt) على جهاز المستخدم
  const handleSaveFile = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'برنامج_بالعربي.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  // قراءة ملف نصي من جهاز المستخدم
  const handleOpenFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          setCode(content);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div id="notepad-container" className="bg-white border-2 border-slate-300 rounded-xl shadow-lg overflow-hidden dir-rtl font-sans">
      {/* شريط العنوان العلوي للمفكرة */}
      <div id="notepad-header" className="bg-slate-800 text-slate-100 px-4 py-2.5 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
          <div className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
          <div className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="font-semibold text-sm mr-2 flex items-center gap-1.5 text-slate-200">
            <FileText className="w-4 h-4 text-emerald-400" />
            محرر المفكرة (Notepad Environment) — برنامج اللغة العربية
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="bg-emerald-950 text-emerald-300 px-2.5 py-1 rounded border border-emerald-800 font-medium">
            مُترجِم اللغة العربية 1.0
          </span>
        </div>
      </div>

      {/* شريط أدوات المفكرة (شريط القوائم: ملف، حفظ، فتح، تحليل) */}
      <div id="notepad-toolbar" className="bg-slate-100 px-4 py-2 border-b border-slate-300 flex flex-wrap items-center justify-between gap-2 text-slate-700 text-sm">
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* زر فتح ملف */}
          <button
            id="btn-open-file"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded hover:bg-slate-50 transition text-slate-700 font-medium shadow-sm active:scale-95"
            title="فتح ملف نصي من الجهاز"
          >
            <FolderOpen className="w-4 h-4 text-amber-600" />
            <span>فتح ملف</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleOpenFile}
            accept=".txt,.ar,.code"
            className="hidden"
          />

          {/* زر حفظ الملف */}
          <button
            id="btn-save-file"
            onClick={handleSaveFile}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded hover:bg-slate-50 transition text-slate-700 font-medium shadow-sm active:scale-95"
            title="حفظ الكود الحالي كملف نصي"
          >
            <Save className="w-4 h-4 text-blue-600" />
            <span>حفظ الملف</span>
          </button>

          {/* زر كود جديد */}
          <button
            id="btn-new-code"
            onClick={() => setCode('')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded hover:bg-slate-50 transition text-slate-700 font-medium shadow-sm active:scale-95"
            title="مسح المفكرة وكتابة كود جديد"
          >
            <RotateCcw className="w-4 h-4 text-slate-500" />
            <span>مسح المفكرة</span>
          </button>

          <div className="h-5 w-px bg-slate-300 mx-1" />

          {/* نماذج أكواد جاهزة */}
          <span className="text-xs text-slate-500 font-medium">أمثلة سريعة:</span>
          <button
            id="preset-basic"
            onClick={() => onLoadPreset('sample1')}
            className="px-2.5 py-1 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-medium transition"
          >
            حساب مساحة
          </button>
          <button
            id="preset-loop"
            onClick={() => onLoadPreset('sample2')}
            className="px-2.5 py-1 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-medium transition"
          >
            حلقة تكرار طالما
          </button>
          <button
            id="preset-condition"
            onClick={() => onLoadPreset('sample3')}
            className="px-2.5 py-1 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-medium transition"
          >
            شروط وملاحظات
          </button>
        </div>

        {/* زر التحليل الأساسي */}
        <button
          id="btn-analyze-code"
          onClick={onAnalyze}
          className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded shadow transition active:scale-95"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>تحليل الكود والمحلي اللفظي</span>
        </button>
      </div>

      {/* منطقة كتابة الكود بنفس طابع المفكرة (Notepad Style) */}
      <div id="editor-area" className="relative flex bg-amber-50/20 min-h-[300px] text-slate-800 font-mono text-base">
        {/* أرقام السطور */}
        <div id="line-numbers" className="w-12 bg-slate-100 text-slate-400 border-l border-slate-200 py-3 text-center text-xs select-none font-sans">
          {Array.from({ length: Math.max(linesCount, 12) }).map((_, idx) => (
            <div key={idx} className="h-6 leading-6">
              {idx + 1}
            </div>
          ))}
        </div>

        {/* حقل إدخال النص الرئيسي للمفكرة */}
        <textarea
          id="code-input-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="اكتب برنامجك باللغة العربية هنا...&#10;مثال:&#10;صحيح س = 10;&#10;عشري ص = 5.5;&#10;إذا (س > ص) {&#10;    طبع(&quot;س أكبر من ص&quot;);&#10;}"
          className="w-full p-3 bg-transparent border-0 resize-y outline-none leading-6 font-mono text-slate-900 placeholder:text-slate-400 dir-rtl"
          style={{ minHeight: '300px' }}
          spellCheck={false}
        />
      </div>

      {/* شريط الحالة السفلي للمفكرة */}
      <div id="notepad-statusbar" className="bg-slate-100 border-t border-slate-300 px-4 py-1.5 flex items-center justify-between text-xs text-slate-600 font-mono">
        <div className="flex items-center gap-4">
          <span>عدد السطور: <strong>{linesCount}</strong></span>
          <span>عدد الحروف: <strong>{charCount}</strong></span>
        </div>
        <div className="flex items-center gap-1 text-emerald-700 font-sans font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>جاهز للتحليل وتكوين جدول الرموز</span>
        </div>
      </div>
    </div>
  );
};
