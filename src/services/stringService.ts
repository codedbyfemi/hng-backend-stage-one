import { StringData, FilterParams } from '../types';
import { StringAnalyzer } from '../util/stringAnalyzer';

export class StringService {
  private stringsDb: Map<string, StringData> = new Map();

  create(value: string): { success: boolean; data?: StringData; error?: string } {
    const properties = StringAnalyzer.computeProperties(value);
    const sha256_hash = properties.sha256_hash;
    
    if (this.stringsDb.has(sha256_hash)) {
      return { success: false, error: 'String already exists in the system' };
    }
    
    const created_at = new Date().toISOString();
    const stringData: StringData = {
      id: sha256_hash,
      value,
      properties,
      created_at
    };
    
    this.stringsDb.set(sha256_hash, stringData);
    return { success: true, data: stringData };
  }

  getByValue(value: string): StringData | null {
    const hash = StringAnalyzer.computeHash(value);
    return this.stringsDb.get(hash) || null;
  }

  getAll(filters: FilterParams): StringData[] {
    let results = Array.from(this.stringsDb.values());
    
    if (filters.is_palindrome !== undefined) {
      results = results.filter(d => d.properties.is_palindrome === filters.is_palindrome);
    }
    
    if (filters.min_length !== undefined) {
      results = results.filter(d => d.properties.length >= filters.min_length!);
    }
    
    if (filters.max_length !== undefined) {
      results = results.filter(d => d.properties.length <= filters.max_length!);
    }
    
    if (filters.word_count !== undefined) {
      results = results.filter(d => d.properties.word_count === filters.word_count);
    }
    
    if (filters.contains_character !== undefined) {
      results = results.filter(d => d.value.includes(filters.contains_character!));
    }
    
    return results;
  }

  delete(value: string): boolean {
    const hash = StringAnalyzer.computeHash(value);
    return this.stringsDb.delete(hash);
  }

  exists(value: string): boolean {
    const hash = StringAnalyzer.computeHash(value);
    return this.stringsDb.has(hash);
  }
}