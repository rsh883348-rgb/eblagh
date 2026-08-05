export type TokenType =
  | 'KEYWORD'      // كلمة محجوزة
  | 'IDENTIFIER'   // مُعَرِّف (اسم متغير)
  | 'NUMBER'       // رقم
  | 'OPERATOR'     // معامل حسابي أو منطقي
  | 'DELIMITER'    // فاصلة أو أقواس
  | 'STRING'       // نص
  | 'UNKNOWN';     // غير معروف

export interface Token {
  lexeme: string;
  type: TokenType;
  line: number;
  column: number;
  categoryArabic: string;
}

export interface SymbolEntry {
  name: string;
  dataType: string;
  lineDeclared: number;
  hashIndex: number;
  scope: string;
}

export interface HashTableBucket {
  index: number;
  entries: SymbolEntry[];
}

export interface DynamicHashTableResult {
  size: number;          // M: Dynamic size calculated based on variables count
  totalSymbols: number;  // N: Count of unique identifiers
  buckets: HashTableBucket[];
  collisionsCount: number;
  hashFormula: string;
}
