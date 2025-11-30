import { Injectable } from '@angular/core';
import { Item, KnapsackResult } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class KnapsackService {

  solve(items: Item[], capacity: number): KnapsackResult {
    const n = items.length;
    
    // Create DP table: dp[i][w] represents max value using first i items with capacity w
    const dp: number[][] = Array(n + 1)
      .fill(0)
      .map(() => Array(capacity + 1).fill(0));

    // Fill the DP table
    for (let i = 1; i <= n; i++) {
      for (let w = 0; w <= capacity; w++) {
        const currentItem = items[i - 1];
        
        if (currentItem.weight <= w) {
          // We can include this item - choose max of including or excluding
          dp[i][w] = Math.max(
            dp[i - 1][w], // Exclude current item
            dp[i - 1][w - currentItem.weight] + currentItem.value // Include current item
          );
        } else {
          // Can't include this item (too heavy)
          dp[i][w] = dp[i - 1][w];
        }
      }
    }

    // Backtrack to find selected items
    const selectedItems: Item[] = [];
    let w = capacity;
    
    for (let i = n; i > 0 && w > 0; i--) {
      // If value comes from including this item
      if (dp[i][w] !== dp[i - 1][w]) {
        selectedItems.push(items[i - 1]);
        w -= items[i - 1].weight;
      }
    }

    return {
      maxValue: dp[n][capacity],
      selectedItems: selectedItems.reverse(),
      dpTable: dp
    };
  }
}
