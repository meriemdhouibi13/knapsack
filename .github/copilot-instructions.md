# Angular 0-1 Knapsack Solver Project

## Project Overview
This is an Angular application that implements a 0-1 knapsack problem solver using dynamic programming, with visual representation of the DP table.

## Features
- ✅ Input interface for items (weight, value) and knapsack capacity
- ✅ Dynamic programming algorithm implementation
- ✅ Visual DP table display
- ✅ Selected items visualization
- ✅ Real-time calculation and results

## Technology Stack
- Angular 21
- TypeScript
- HTML/CSS for UI
- FormsModule for two-way data binding

## Project Structure
```
src/app/
├── models/item.model.ts          - Data models (Item, KnapsackResult)
├── services/knapsack.service.ts  - DP algorithm implementation
├── app.ts                        - Main component with logic
├── app.html                      - Template with input/output UI
└── app.css                       - Responsive styles
```

## Algorithm Implementation
The 0-1 knapsack solver uses:
- **Dynamic Programming**: O(n × W) time complexity
- **Backtracking**: To find selected items
- **2D Table**: Tracks max value for each item/capacity combination

## Running the Application
```bash
npm start              # Development server at http://localhost:4200
npm run build          # Production build
npm test               # Run tests
```

## Project Status
✅ Project fully implemented and running
✅ All core features completed
✅ Build successful
✅ Development server running on http://localhost:4200

## How to Use
1. Set knapsack capacity (default: 8)
2. Add items with name, weight, and value
3. Click "Solve Knapsack Problem"
4. View results: max value, selected items, and DP table

## Sample Data Included
The app comes pre-loaded with 4 sample items for quick testing.
