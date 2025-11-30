import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Item, KnapsackResult } from './models/item.model';
import { KnapsackService } from './services/knapsack.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = '0-1 Knapsack Solver';
  
  // Input fields
  itemName = '';
  itemWeight: number | null = null;
  itemValue: number | null = null;
  capacity: number | null = null;
  
  // Data
  items: Item[] = [];
  result: KnapsackResult | null = null;

  constructor(private knapsackService: KnapsackService) {
    // Add sample items
    this.items = [
      { name: 'Item 1', weight: 2, value: 3 },
      { name: 'Item 2', weight: 3, value: 4 },
      { name: 'Item 3', weight: 4, value: 5 },
      { name: 'Item 4', weight: 5, value: 6 }
    ];
    this.capacity = 8;
  }

  addItem(): void {
    if (this.itemName && this.itemWeight !== null && this.itemWeight > 0 && 
        this.itemValue !== null && this.itemValue > 0) {
      this.items.push({
        name: this.itemName,
        weight: this.itemWeight,
        value: this.itemValue
      });
      
      // Clear input fields
      this.itemName = '';
      this.itemWeight = null;
      this.itemValue = null;
      
      // Clear results when items change
      this.result = null;
    }
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
    this.result = null;
  }

  solve(): void {
    if (this.items.length > 0 && this.capacity !== null && this.capacity > 0) {
      this.result = this.knapsackService.solve(this.items, this.capacity);
    }
  }

  getCellClass(rowIndex: number, colIndex: number): string {
    if (!this.result) return '';
    
    // Highlight the final result cell
    if (rowIndex === this.result.dpTable.length - 1 && 
        colIndex === this.result.dpTable[0].length - 1) {
      return 'final-result';
    }
    
    return '';
  }

  isItemSelected(item: Item): boolean {
    if (!this.result) return false;
    return this.result.selectedItems.some(i => 
      i.name === item.name && i.weight === item.weight && i.value === item.value
    );
  }

  getTotalWeight(): number {
    if (!this.result) return 0;
    return this.result.selectedItems.reduce((sum, item) => sum + item.weight, 0);
  }
}
