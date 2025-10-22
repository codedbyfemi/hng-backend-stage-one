import { Request, Response } from 'express';
import { StringService } from '../services/stringService';
import { FilterParams } from '../types';

export class StringController {
  private stringService: StringService;

  constructor(stringService: StringService) {
    this.stringService = stringService;
  }

  createString = (req: Request, res: Response): Response => {
    if (!req.body || !('value' in req.body)) {
      return res.status(400).json({ error: "Missing required field 'value'" });
    }
    
    const { value } = req.body;
    
    if (typeof value !== 'string') {
      return res.status(422).json({ error: "Field 'value' must be a string" });
    }
    
    const result = this.stringService.create(value);
    
    if (!result.success) {
      return res.status(409).json({ error: result.error });
    }
    
    return res.status(201).json(result.data);
  };

  getString = (req: Request, res: Response): Response => {
    const stringValue = req.params.string_value;
    
    if (!stringValue) {
      return res.status(400).json({ error: "String value is required" });
    }
    
    const stringData = this.stringService.getByValue(stringValue);
    
    if (!stringData) {
      return res.status(404).json({ error: "String does not exist in the system" });
    }
    
    return res.status(200).json(stringData);
  };

  getAllStrings = (req: Request, res: Response): Response => {
    try {
      const filters: FilterParams = {};
      
      if (req.query.is_palindrome) {
        const palStr = (req.query.is_palindrome as string).toLowerCase();
        if (palStr !== 'true' && palStr !== 'false') {
          return res.status(400).json({ 
            error: "Invalid value for 'is_palindrome', must be 'true' or 'false'" 
          });
        }
        filters.is_palindrome = palStr === 'true';
      }
      
      if (req.query.min_length) {
        const minLen = parseInt(req.query.min_length as string);
        if (isNaN(minLen)) {
          return res.status(400).json({ 
            error: "Invalid value for 'min_length', must be an integer" 
          });
        }
        filters.min_length = minLen;
      }
      
      if (req.query.max_length) {
        const maxLen = parseInt(req.query.max_length as string);
        if (isNaN(maxLen)) {
          return res.status(400).json({ 
            error: "Invalid value for 'max_length', must be an integer" 
          });
        }
        filters.max_length = maxLen;
      }
      
      if (req.query.word_count) {
        const wordCount = parseInt(req.query.word_count as string);
        if (isNaN(wordCount)) {
          return res.status(400).json({ 
            error: "Invalid value for 'word_count', must be an integer" 
          });
        }
        filters.word_count = wordCount;
      }
      
      if (req.query.contains_character) {
        const char = req.query.contains_character as string;
        if (char.length !== 1) {
          return res.status(400).json({ 
            error: "Invalid value for 'contains_character', must be a single character" 
          });
        }
        filters.contains_character = char;
      }
      
      const filteredStrings = this.stringService.getAll(filters);
      
      const response = {
        data: filteredStrings,
        count: filteredStrings.length,
        filters_applied: filters
      };
      
      return res.status(200).json(response);
      
    } catch (error) {
      return res.status(400).json({ 
        error: `Error processing request: ${error instanceof Error ? error.message : 'Unknown error'}` 
      });
    }
  };


  deleteString = (req: Request, res: Response): Response => {
    const stringValue = req.params.string_value;
    
    if (!stringValue) {
      return res.status(400).json({ error: "String value is required" });
    }
    
    if (!this.stringService.exists(stringValue)) {
      return res.status(404).json({ error: "String does not exist in the system" });
    }
    
    this.stringService.delete(stringValue);
    return res.status(204).send();
  };
}