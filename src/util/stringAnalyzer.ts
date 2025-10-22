import crypto from 'crypto';
import { StringProperties, CharacterFrequencyMap } from '../types';

export class StringAnalyzer {
  static computeProperties(value: string): StringProperties {
    const length = value.length;
    
    const normalized = value.toLowerCase();
    const is_palindrome = normalized === normalized.split('').reverse().join('');
    
    const unique_characters = new Set(value).size;
    
    const word_count = value.split(/\s+/).filter(word => word.length > 0).length;
    
    const sha256_hash = crypto.createHash('sha256').update(value).digest('hex');
    
    const character_frequency_map: CharacterFrequencyMap = {};
    for (const char of value) {
      character_frequency_map[char] = (character_frequency_map[char] || 0) + 1;
    }
    
    return {
      length,
      is_palindrome,
      unique_characters,
      word_count,
      sha256_hash,
      character_frequency_map
    };
  }

  static computeHash(value: string): string {
    return crypto.createHash('sha256').update(value).digest('hex');
  }
}