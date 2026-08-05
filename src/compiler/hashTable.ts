import { Token, SymbolEntry, DynamicHashTableResult, HashTableBucket } from '../types';

// حساب أقرب عدد أولي أكبر من أو يساوي الحد الأدنى المطلوب
function nextPrime(n: number): number {
  function isPrime(num: number): boolean {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
      if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
  }

  let prime = Math.max(7, n);
  while (!isPrime(prime)) {
    prime++;
  }
  return prime;
}

// دالة الهاش (Hash Function)
// h(key) = sum(charCodes) % M
export function calculateHash(key: string, tableSize: number): number {
  let sum = 0;
  for (let i = 0; i < key.length; i++) {
    sum += key.charCodeAt(i);
  }
  return sum % tableSize;
}

// بناء جدول الرموز الديناميكي بناءً على التوكنات المستخرجة
export function buildDynamicSymbolTable(tokens: Token[]): DynamicHashTableResult {
  // 1. استخراج المتغيرات الفريدة (Identifiers)
  const identifierTokens: Token[] = [];
  const uniqueNames = new Set<string>();

  // ربط أنواع البيانات بالمتغيرات أثناء التحليل
  const variableDataTypes = new Map<string, string>();
  let lastKeywordType = 'غير محدد';

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.type === 'KEYWORD' && ['صحيح', 'عشري', 'نص', 'منطقي', 'متغير', 'ثابت'].includes(token.lexeme)) {
      lastKeywordType = token.lexeme;
    } else if (token.type === 'IDENTIFIER') {
      if (!uniqueNames.has(token.lexeme)) {
        uniqueNames.add(token.lexeme);
        identifierTokens.push(token);
        variableDataTypes.set(token.lexeme, lastKeywordType);
      }
    } else if (token.lexeme === ';' || token.lexeme === '}') {
      lastKeywordType = 'غير محدد';
    }
  }

  const totalSymbols = uniqueNames.size;

  // 2. حساب الحجم الديناميكي M بناءً على عدد المتغيرات N
  // نختار M كـ عدد أولي أضخم من (N * 1.5) لضمان كفاءة التخزين وعدم وجود ازدحام
  const targetMinSize = Math.max(7, Math.ceil(totalSymbols * 1.5));
  const dynamicSize = nextPrime(targetMinSize);

  // 3. إنشاء الخانات (Buckets) بحجم M
  const buckets: HashTableBucket[] = Array.from({ length: dynamicSize }, (_, index) => ({
    index,
    entries: []
  }));

  let collisionsCount = 0;

  // 4. إدراج المتغيرات في جدول الهاش
  uniqueNames.forEach((name) => {
    const firstToken = identifierTokens.find((t) => t.lexeme === name);
    const lineDeclared = firstToken ? firstToken.line : 1;
    const dataType = variableDataTypes.get(name) || 'عام';

    const hashIndex = calculateHash(name, dynamicSize);
    const bucket = buckets[hashIndex];

    // إذا كان الباكت يحتوي بالكامل على عناصر سابقة، فهذا يعني حدوث تصادم (Collision)
    if (bucket.entries.length > 0) {
      collisionsCount++;
    }

    const entry: SymbolEntry = {
      name,
      dataType,
      lineDeclared,
      hashIndex,
      scope: 'عام (Global)'
    };

    bucket.entries.push(entry);
  });

  return {
    size: dynamicSize,
    totalSymbols,
    buckets,
    collisionsCount,
    hashFormula: `h(الاسم) = (مجموع قيم ASCII للحروف) mod ${dynamicSize}`
  };
}
