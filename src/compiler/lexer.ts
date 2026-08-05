import { Token, TokenType } from '../types';

// الكلمات المحجوزة باللغة العربية
export const ARABIC_KEYWORDS = new Set<string>([
  'صحيح',      // int
  'عشري',      // float
  'نص',        // string
  'منطقي',     // boolean
  'متغير',     // var / let
  'ثابت',      // const
  'دالة',      // function
  'إذا',       // if
  'وإلا',      // else
  'طالما',     // while
  'لكل',       // for
  'إرجاع',     // return
  'طبع',       // print
  'صواب',      // true
  'خطأ',       // false
  'انتهي',     // break
  'استمر'      // continue
]);

// خريطة تصنيف أنواع التوكن بالعربية
export const CATEGORY_MAP_AR: Record<TokenType, string> = {
  KEYWORD: 'كلمة محجوزة',
  IDENTIFIER: 'مُعرِّف (اسم متغير)',
  NUMBER: 'عدد (رقم)',
  OPERATOR: 'معامل (حسابي/منطقي)',
  DELIMITER: 'فاصلة / محدد',
  STRING: 'سلسلة نصية',
  UNKNOWN: 'رمز غير معروف'
};

// فحص ما إذا كان الحرف حرفاً عربياً أو إنجليزياً أو شرطة سفلية
function isAlpha(ch: string): boolean {
  return /^[\p{L}_]$/u.test(ch);
}

// فحص ما إذا كان الحرف رقماً (عربياً أو إنجليزياً)
function isDigit(ch: string): boolean {
  return /^[0-9٠-٩]$/.test(ch);
}

function isAlphaNumeric(ch: string): boolean {
  return isAlpha(ch) || isDigit(ch);
}

export function tokenize(sourceCode: string): Token[] {
  const tokens: Token[] = [];
  let line = 1;
  let column = 1;
  let i = 0;

  while (i < sourceCode.length) {
    const ch = sourceCode[i];

    // السطور الجديدة والمسافات
    if (ch === '\n') {
      line++;
      column = 1;
      i++;
      continue;
    }

    if (/\s/.test(ch)) {
      column++;
      i++;
      continue;
    }

    // التعليقات (Single-line // & Multi-line /* */)
    if (ch === '/' && sourceCode[i + 1] === '/') {
      while (i < sourceCode.length && sourceCode[i] !== '\n') {
        i++;
      }
      continue;
    }

    if (ch === '/' && sourceCode[i + 1] === '*') {
      i += 2;
      while (i < sourceCode.length - 1 && !(sourceCode[i] === '*' && sourceCode[i + 1] === '/')) {
        if (sourceCode[i] === '\n') line++;
        i++;
      }
      i += 2;
      continue;
    }

    // النصوص (Strings)
    if (ch === '"' || ch === "'") {
      const quote = ch;
      const startCol = column;
      let strVal = '';
      i++;
      column++;

      while (i < sourceCode.length && sourceCode[i] !== quote && sourceCode[i] !== '\n') {
        strVal += sourceCode[i];
        i++;
        column++;
      }

      if (i < sourceCode.length && sourceCode[i] === quote) {
        i++;
        column++;
      }

      tokens.push({
        lexeme: `"${strVal}"`,
        type: 'STRING',
        line,
        column: startCol,
        categoryArabic: CATEGORY_MAP_AR['STRING']
      });
      continue;
    }

    // الأرقام (Numbers)
    if (isDigit(ch)) {
      const startCol = column;
      let numStr = '';

      while (i < sourceCode.length && (isDigit(sourceCode[i]) || sourceCode[i] === '.')) {
        numStr += sourceCode[i];
        i++;
        column++;
      }

      tokens.push({
        lexeme: numStr,
        type: 'NUMBER',
        line,
        column: startCol,
        categoryArabic: CATEGORY_MAP_AR['NUMBER']
      });
      continue;
    }

    // الكلمات المحجوزة والمُعرِّفات (Arabic/English Words & Identifiers)
    if (isAlpha(ch)) {
      const startCol = column;
      let word = '';

      while (i < sourceCode.length && isAlphaNumeric(sourceCode[i])) {
        word += sourceCode[i];
        i++;
        column++;
      }

      const isKeyword = ARABIC_KEYWORDS.has(word);
      const type: TokenType = isKeyword ? 'KEYWORD' : 'IDENTIFIER';

      tokens.push({
        lexeme: word,
        type,
        line,
        column: startCol,
        categoryArabic: CATEGORY_MAP_AR[type]
      });
      continue;
    }

    // المعاملات المركبة (Operators like ==, !=, <=, >=, &&, ||)
    const twoChars = sourceCode.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '&&', '||', '+=', '-='].includes(twoChars)) {
      tokens.push({
        lexeme: twoChars,
        type: 'OPERATOR',
        line,
        column,
        categoryArabic: CATEGORY_MAP_AR['OPERATOR']
      });
      i += 2;
      column += 2;
      continue;
    }

    // المعاملات المفردة (+, -, *, /, =, <, >)
    if (['+', '-', '*', '/', '=', '<', '>'].includes(ch)) {
      tokens.push({
        lexeme: ch,
        type: 'OPERATOR',
        line,
        column,
        categoryArabic: CATEGORY_MAP_AR['OPERATOR']
      });
      i++;
      column++;
      continue;
    }

    // الفواصل والمحددات (; , ( ) { } [ ])
    if ([';', ',', '(', ')', '{', '}', '[', ']'].includes(ch)) {
      tokens.push({
        lexeme: ch,
        type: 'DELIMITER',
        line,
        column,
        categoryArabic: CATEGORY_MAP_AR['DELIMITER']
      });
      i++;
      column++;
      continue;
    }

    // أي رمز آخر غير معروف
    tokens.push({
      lexeme: ch,
      type: 'UNKNOWN',
      line,
      column,
      categoryArabic: CATEGORY_MAP_AR['UNKNOWN']
    });
    i++;
    column++;
  }

  return tokens;
}
