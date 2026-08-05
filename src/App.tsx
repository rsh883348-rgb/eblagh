import React, { useState, useEffect } from 'react';
import { Notepad } from './components/Notepad';
import { AnalysisOutput } from './components/AnalysisOutput';
import { AssignmentRequirementsModal } from './components/AssignmentRequirementsModal';
import { tokenize } from './compiler/lexer';
import { buildDynamicSymbolTable } from './compiler/hashTable';
import { Token, DynamicHashTableResult } from './types';
import { Terminal, CheckCircle, HelpCircle, Download, BookOpen, Layers } from 'lucide-react';

const SAMPLE_CODES = {
  sample1: `// برنامج حساب المساحة باللغة العربية
صحيح العرض = 10;
عشري الطول = 15.5;
عشري المساحة = العرض * الطول;

إذا (المساحة > 100) {
    طبع("مساحة كبيرة جداً");
} وإلا {
    طبع("مساحة مقبولة");
}`,
  sample2: `// برنامج العداد مع حلقة طالما
متغير العداد = 1;
صحيح المجموع = 0;

طالما (العداد <= 5) {
    المجموع = المجموع + العداد;
    العداد = العداد + 1;
}

طبع("المجموع النهائي هو:");
طبع(المجموع);`,
  sample3: `// برنامج اختبار التقدير بكلمات محجوزة عربية
صحيح الدرجة = 85;
نص التقدير = "ممتاز";

إذا (الدرجة >= 90) {
    التقدير = "ممتاز";
} وإلا {
    التقدير = "جيد جداً";
}

طبع(التقدير);`
};

export function App() {
  const [code, setCode] = useState<string>(SAMPLE_CODES.sample1);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [symbolTable, setSymbolTable] = useState<DynamicHashTableResult>({
    size: 7,
    totalSymbols: 0,
    buckets: [],
    collisionsCount: 0,
    hashFormula: ''
  });
  const [showRequirementsModal, setShowRequirementsModal] = useState<boolean>(false);

  // تحليل الكود عند أول التحميل أو عند الضغط على زر التحليل
  const handleAnalyzeCode = () => {
    const extractedTokens = tokenize(code);
    const dynamicTable = buildDynamicSymbolTable(extractedTokens);
    setTokens(extractedTokens);
    setSymbolTable(dynamicTable);
  };

  useEffect(() => {
    handleAnalyzeCode();
  }, []);

  const handleLoadPreset = (key: string) => {
    if (key in SAMPLE_CODES) {
      const newCode = SAMPLE_CODES[key as keyof typeof SAMPLE_CODES];
      setCode(newCode);
      const extractedTokens = tokenize(newCode);
      const dynamicTable = buildDynamicSymbolTable(extractedTokens);
      setTokens(extractedTokens);
      setSymbolTable(dynamicTable);
    }
  };

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-16 dir-rtl">
      {/* الهيدر العلوي الرئيسي */}
      <header id="main-header" className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-inner">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white flex items-center gap-2">
                مترجم اللغة العربية (Arabic Compiler)
                <span className="text-xs font-normal bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full">
                  التكليف 2 (Lab 2)
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                بيئة المفكرة (Notepad) • كلمات محجوزة بالعربية • جدول هاش ديناميكي للرموز
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-open-requirements"
              onClick={() => setShowRequirementsModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold transition"
            >
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>مطابقة شروط التكليف (100%)</span>
            </button>
          </div>
        </div>
      </header>

      {/* المحتوى الرئيسي للمشروع */}
      <main id="main-content-wrapper" className="max-w-7xl mx-auto px-4 mt-6">
        {/* ملخص الميزات الثلاث المستهدفة */}
        <div id="features-banner" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="p-2.5 bg-amber-100 text-amber-800 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">1. بيئة المفكرة (Notepad)</h4>
              <p className="text-xs text-slate-500">كتابة، حفظ الملفات، فتح وسكب الأكواد</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-lg">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">2. كلمات محجوزة بالعربية</h4>
              <p className="text-xs text-slate-500">صحيح، عشري، نص، إذا، طالما، طبع</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 text-blue-800 rounded-lg">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">3. جدول هاش ديناميكي</h4>
              <p className="text-xs text-slate-500">يتغير الحجم M تلقائياً حسب عدد المتغيرات N</p>
            </div>
          </div>
        </div>

        {/* محرر المفكرة */}
        <Notepad
          code={code}
          setCode={setCode}
          onAnalyze={handleAnalyzeCode}
          onLoadPreset={handleLoadPreset}
        />

        {/* مخرجات التحليل اللفظي وجدول الرموز الديناميكي */}
        <AnalysisOutput
          tokens={tokens}
          symbolTable={symbolTable}
        />
      </main>

      {/* نافذة مطابقة شروط التكليف */}
      <AssignmentRequirementsModal
        isOpen={showRequirementsModal}
        onClose={() => setShowRequirementsModal(false)}
      />
    </div>
  );
}

export default App;
