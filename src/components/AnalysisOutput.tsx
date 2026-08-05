import React, { useState } from 'react';
import { Token, DynamicHashTableResult, TokenType } from '../types';
import { Database, Table, Sparkles, AlertCircle, Hash, Code2 } from 'lucide-react';

interface AnalysisOutputProps {
  tokens: Token[];
  symbolTable: DynamicHashTableResult;
}

export const AnalysisOutput: React.FC<AnalysisOutputProps> = ({
  tokens,
  symbolTable,
}) => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'symbols'>('tokens');
  const [tokenFilter, setTokenFilter] = useState<string>('ALL');

  // تصفية التوكنات بناءً على الفئة المخُتارة
  const filteredTokens = tokens.filter((t) => {
    if (tokenFilter === 'ALL') return true;
    return t.type === tokenFilter;
  });

  // إحصائيات التوكنات
  const keywordsCount = tokens.filter((t) => t.type === 'KEYWORD').length;
  const identifiersCount = tokens.filter((t) => t.type === 'IDENTIFIER').length;
  const numbersCount = tokens.filter((t) => t.type === 'NUMBER').length;
  const operatorsCount = tokens.filter((t) => t.type === 'OPERATOR').length;

  return (
    <div id="analysis-results-section" className="mt-8 bg-white border border-slate-300 rounded-xl shadow-lg overflow-hidden dir-rtl font-sans">
      {/* رأس ألسنة التبويب (Tabs) */}
      <div id="results-tabs-header" className="bg-slate-100 border-b border-slate-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            id="tab-btn-tokens"
            onClick={() => setActiveTab('tokens')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition ${
              activeTab === 'tokens'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Table className="w-4 h-4" />
            <span>جدول الرموز والكلمات المحجوزة (Tokens) ({tokens.length})</span>
          </button>

          <button
            id="tab-btn-symbols"
            onClick={() => setActiveTab('symbols')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition ${
              activeTab === 'symbols'
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>جدول الرموز الديناميكي (Symbol Table - Dynamic Hash)</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          تم التعرف على <strong className="text-emerald-700">{keywordsCount}</strong> كلمة محجوزة و <strong className="text-blue-700">{symbolTable.totalSymbols}</strong> متغير
        </div>
      </div>

      {/* المحتوى حسب التبويب النشط */}
      <div id="results-tab-content" className="p-6">
        {/* ================= 1. جدول الكلمات والتوكنات ================= */}
        {activeTab === 'tokens' && (
          <div id="tokens-view" className="space-y-4">
            {/* شريط الفلترة الإحصائية */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span>عرض الفئة:</span>
                <button
                  onClick={() => setTokenFilter('ALL')}
                  className={`px-2.5 py-1 rounded transition ${tokenFilter === 'ALL' ? 'bg-slate-800 text-white' : 'bg-white border text-slate-600'}`}
                >
                  الكل ({tokens.length})
                </button>
                <button
                  onClick={() => setTokenFilter('KEYWORD')}
                  className={`px-2.5 py-1 rounded transition ${tokenFilter === 'KEYWORD' ? 'bg-emerald-700 text-white' : 'bg-white border text-slate-600'}`}
                >
                  كلمات محجوزة ({keywordsCount})
                </button>
                <button
                  onClick={() => setTokenFilter('IDENTIFIER')}
                  className={`px-2.5 py-1 rounded transition ${tokenFilter === 'IDENTIFIER' ? 'bg-blue-700 text-white' : 'bg-white border text-slate-600'}`}
                >
                  متغيرات ({identifiersCount})
                </button>
                <button
                  onClick={() => setTokenFilter('NUMBER')}
                  className={`px-2.5 py-1 rounded transition ${tokenFilter === 'NUMBER' ? 'bg-purple-700 text-white' : 'bg-white border text-slate-600'}`}
                >
                  أرقام ({numbersCount})
                </button>
                <button
                  onClick={() => setTokenFilter('OPERATOR')}
                  className={`px-2.5 py-1 rounded transition ${tokenFilter === 'OPERATOR' ? 'bg-amber-700 text-white' : 'bg-white border text-slate-600'}`}
                >
                  معاملات ({operatorsCount})
                </button>
              </div>

              <div className="text-xs text-slate-500">
                نتائج التحليل اللفظي (Lexical Analysis)
              </div>
            </div>

            {/* جدول التوكنات التفصيلي */}
            <div className="border border-slate-200 rounded-lg overflow-x-auto shadow-sm">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-800 text-slate-100 text-xs font-bold">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">الرمز (Lexeme)</th>
                    <th className="px-4 py-3">التصنيف بالعربية</th>
                    <th className="px-4 py-3">نوع التوكن (Token Type)</th>
                    <th className="px-4 py-3">رقم السطر</th>
                    <th className="px-4 py-3">رقم العمود</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTokens.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-400">
                        لا توجد رموز تطابق الفلتر المحدد.
                      </td>
                    </tr>
                  ) : (
                    filteredTokens.map((token, idx) => {
                      const isKeyword = token.type === 'KEYWORD';
                      const isIdentifier = token.type === 'IDENTIFIER';

                      return (
                        <tr
                          key={idx}
                          className={`hover:bg-slate-50 transition ${
                            isKeyword ? 'bg-emerald-50/50' : isIdentifier ? 'bg-blue-50/30' : ''
                          }`}
                        >
                          <td className="px-4 py-2.5 text-slate-400 text-xs font-mono">{idx + 1}</td>
                          <td className="px-4 py-2.5 font-bold font-mono text-slate-900 dir-ltr text-right">
                            <span className={`px-2 py-0.5 rounded ${
                              isKeyword
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-extrabold'
                                : isIdentifier
                                ? 'bg-blue-100 text-blue-900 border border-blue-300'
                                : token.type === 'NUMBER'
                                ? 'bg-purple-100 text-purple-900'
                                : 'text-slate-800'
                            }`}>
                              {token.lexeme}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 font-medium text-slate-700">{token.categoryArabic}</td>
                          <td className="px-4 py-2.5 text-xs font-mono">
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                              {token.type}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-slate-600 font-mono text-xs">{token.line}</td>
                          <td className="px-4 py-2.5 text-slate-600 font-mono text-xs">{token.column}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= 2. جدول الرموز الديناميكي ================= */}
        {activeTab === 'symbols' && (
          <div id="dynamic-hash-view" className="space-y-6">
            {/* كارت توضيحي لإثبات ديناميكية حجم الهاش */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-5 rounded-xl shadow-md border border-blue-800">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span>ملاحظة التكليف المطلوب: إزالة الحجم الثابت وإنشاء جدول هاش ديناميكي</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    جدول الرموز ذو الحجم الديناميكي المتغير (Dynamic Hash Table)
                  </h3>
                  <p className="text-blue-200 text-xs mt-1">
                    يتم استخراج عدد المتغيرات <strong className="text-white">N</strong> ديناميكياً من الكود المكتوب، ثم يتم حساب حجم الجدول الأولي <strong className="text-white">M</strong> كأصغر عدد أولي يتناسب مع <strong className="text-white">N</strong> بدلاً من الحجم الثابت القديم (10).
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/20">
                  <div className="text-center px-3 border-l border-white/20">
                    <div className="text-2xl font-black text-amber-300 font-mono">{symbolTable.totalSymbols}</div>
                    <div className="text-[11px] text-blue-200">عدد المتغيرات (N)</div>
                  </div>
                  <div className="text-center px-3 border-l border-white/20">
                    <div className="text-2xl font-black text-emerald-400 font-mono">{symbolTable.size}</div>
                    <div className="text-[11px] text-blue-200">حجم الجدول (M)</div>
                  </div>
                  <div className="text-center px-3">
                    <div className="text-2xl font-black text-rose-300 font-mono">{symbolTable.collisionsCount}</div>
                    <div className="text-[11px] text-blue-200">التصادمات</div>
                  </div>
                </div>
              </div>

              {/* معادلة الهاش المستعملة */}
              <div className="mt-4 pt-3 border-t border-blue-800/80 flex items-center justify-between text-xs text-blue-200 font-mono">
                <span className="flex items-center gap-1.5">
                  <Hash className="w-4 h-4 text-emerald-400" />
                  <span>معادلة الهاش: <strong>{symbolTable.hashFormula}</strong></span>
                </span>
                <span className="bg-blue-800/60 px-2.5 py-1 rounded border border-blue-700 text-blue-100">
                  الحجم ديناميكي ويتغير تلقائياً مع تغير عدد المتغيرات
                </span>
              </div>
            </div>

            {/* تمثيل الخانات (Buckets) الخاصة بجدول الهاش */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-600" />
                <span>عرض الخانات الحالية في جدول الهاش (Buckets 0 to {symbolTable.size - 1}):</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {symbolTable.buckets.map((bucket) => {
                  const hasEntries = bucket.entries.length > 0;
                  const hasCollision = bucket.entries.length > 1;

                  return (
                    <div
                      key={bucket.index}
                      className={`p-3 rounded-lg border text-sm transition ${
                        hasCollision
                          ? 'bg-amber-50 border-amber-300 shadow-sm'
                          : hasEntries
                          ? 'bg-blue-50/60 border-blue-200'
                          : 'bg-slate-50 border-slate-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                        <span className="font-mono text-xs font-bold text-slate-600">
                          الخانة Index [{bucket.index}]
                        </span>
                        {hasCollision && (
                          <span className="text-[10px] bg-amber-200 text-amber-900 font-bold px-2 py-0.5 rounded border border-amber-300 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            تصادم (Chaining)
                          </span>
                        )}
                        {!hasEntries && (
                          <span className="text-[11px] text-slate-400 font-mono">فارغة</span>
                        )}
                      </div>

                      {hasEntries ? (
                        <div className="space-y-2">
                          {bucket.entries.map((entry, idx) => (
                            <div
                              key={idx}
                              className="bg-white p-2 rounded border border-slate-200 text-xs font-mono space-y-1 shadow-2xs"
                            >
                              <div className="flex items-center justify-between font-bold text-slate-900">
                                <span className="text-blue-700">{entry.name}</span>
                                <span className="text-slate-500 font-sans font-normal text-[11px]">
                                  سطر: {entry.lineDeclared}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-[11px] text-slate-600 font-sans">
                                <span>نوع البيانات: <strong className="text-slate-800">{entry.dataType}</strong></span>
                                <span className="text-slate-500">{entry.scope}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-2 text-xs text-slate-400 font-mono">
                          -- لا يوجد عناصر --
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
