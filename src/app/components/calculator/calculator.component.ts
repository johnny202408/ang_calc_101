import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CalculatorService } from '../../services/calculator.service';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss']
})
export class CalculatorComponent {
  display: string = '0';
  previousValue: string = '';
  operation: string = '';
  waitingForOperand: boolean = false;
  
  buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '', '.', '=']
  ];

  constructor(private calculatorService: CalculatorService) {}

  onButtonClick(value: string): void {
    switch (value) {
      case 'C':
        this.clear();
        break;
      case '±':
        this.toggleSign();
        break;
      case '%':
        this.percentage();
        break;
      case '=':
        this.calculate();
        break;
      case '+':
      case '-':
      case '×':
      case '÷':
        this.setOperation(value);
        break;
      case '.':
        this.inputDecimal();
        break;
      default:
        this.inputNumber(value);
    }
  }

  clear(): void {
    this.display = '0';
    this.previousValue = '';
    this.operation = '';
    this.waitingForOperand = false;
  }

  toggleSign(): void {
    if (this.display !== '0') {
      this.display = this.display.startsWith('-') 
        ? this.display.slice(1) 
        : '-' + this.display;
    }
  }

  percentage(): void {
    const value = parseFloat(this.display);
    this.display = this.calculatorService.formatNumber(value / 100);
  }

  inputNumber(num: string): void {
    if (this.waitingForOperand) {
      this.display = num;
      this.waitingForOperand = false;
    } else {
      this.display = this.display === '0' ? num : this.display + num;
    }
  }

  inputDecimal(): void {
    if (this.waitingForOperand) {
      this.display = '0.';
      this.waitingForOperand = false;
    } else if (this.display.indexOf('.') === -1) {
      this.display += '.';
    }
  }

  setOperation(nextOperation: string): void {
    const inputValue = parseFloat(this.display);

    if (this.previousValue === '') {
      this.previousValue = this.display;
    } else if (this.operation) {
      const currentValue = parseFloat(this.previousValue);
      const newValue = this.performCalculation(currentValue, inputValue, this.operation);
      
      this.display = this.calculatorService.formatNumber(newValue);
      this.previousValue = this.display;
    }

    this.waitingForOperand = true;
    this.operation = nextOperation;
  }

  calculate(): void {
    if (this.operation && this.previousValue !== '') {
      const currentValue = parseFloat(this.previousValue);
      const inputValue = parseFloat(this.display);
      const newValue = this.performCalculation(currentValue, inputValue, this.operation);
      
      this.display = this.calculatorService.formatNumber(newValue);
      this.previousValue = '';
      this.operation = '';
      this.waitingForOperand = true;
    }
  }

  private performCalculation(firstValue: number, secondValue: number, operation: string): number {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      default:
        return secondValue;
    }
  }

  getButtonClass(button: string): string {
    if (['C', '±', '%'].includes(button)) return 'function-btn';
    if (['÷', '×', '-', '+', '='].includes(button)) return 'operator-btn';
    if (button === '0') return 'zero-btn';
    if (button === '') return 'empty-btn';
    return 'number-btn';
  }
}