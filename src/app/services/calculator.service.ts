import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {
  
  constructor() { }

  calculate(expression: string): number {
    try {
      // Remove any whitespace
      expression = expression.replace(/\s/g, '');
      
      // Basic validation
      if (!/^[0-9+\-*/.()]+$/.test(expression)) {
        throw new Error('Invalid characters in expression');
      }
      
      // Evaluate the expression safely
      return Function('"use strict"; return (' + expression + ')')();
    } catch (error) {
      throw new Error('Invalid expression');
    }
  }

  formatNumber(num: number): string {
    if (num === Math.floor(num)) {
      return num.toString();
    }
    return parseFloat(num.toFixed(10)).toString();
  }
}