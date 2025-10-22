export interface CharacterFrequencyMap {
  [key: string]: number;
}

export interface StringProperties {
  length: number;
  is_palindrome: boolean;
  unique_characters: number;
  word_count: number;
  sha256_hash: string;
  character_frequency_map: CharacterFrequencyMap;
}

export interface StringData {
  id: string;
  value: string;
  properties: StringProperties;
  created_at: string;
}

export interface FilterParams {
  is_palindrome?: boolean;
  min_length?: number;
  max_length?: number;
  word_count?: number;
  contains_character?: string;
}