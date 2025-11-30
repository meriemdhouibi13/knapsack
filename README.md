# 0-1 Knapsack Solver - Angular Application

An interactive Angular application that solves the 0-1 knapsack problem using dynamic programming, with comprehensive visualization of the DP table and selected items.

## Features

- **Interactive Input Interface**: Add items with custom names, weights, and values
- **Capacity Configuration**: Set the knapsack capacity
- **Dynamic Programming Algorithm**: Efficient 0-1 knapsack solver
- **DP Table Visualization**: See the complete dynamic programming table
- **Selected Items Display**: View which items were selected for optimal value
- **Real-time Calculations**: Instant results when solving the problem
- **Sample Data**: Pre-loaded with example items for quick testing

## How It Works

The application implements the classic 0-1 knapsack problem solution:

1. **Dynamic Programming Table**: Creates a 2D table where `dp[i][w]` represents the maximum value achievable using the first `i` items with capacity `w`
2. **Backtracking**: Traces back through the DP table to find which items were selected
3. **Visualization**: Displays the complete DP table with highlighted final result

## Usage

### Running the Application

```bash
npm start
```

The application will be available at `http://localhost:4200/`

### Building for Production

```bash
npm run build
```

### Running Tests

```bash
npm test
```

## How to Use the App

1. **Set Capacity**: Enter the maximum weight capacity of the knapsack
2. **Add Items**: 
   - Enter item name, weight, and value
   - Click "Add Item" or press Enter
3. **View Items**: See all added items with their value/weight ratios
4. **Solve**: Click "Solve Knapsack Problem" to run the algorithm
5. **View Results**:
   - Maximum value achieved
   - Total weight used
   - List of selected items
   - Complete DP table visualization

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── item.model.ts        # Item and Result interfaces
│   ├── services/
│   │   └── knapsack.service.ts  # DP algorithm implementation
│   ├── app.ts                   # Main component
│   ├── app.html                 # Template
│   └── app.css                  # Styles
├── index.html
├── main.ts
└── styles.css
```

## Algorithm Complexity

- **Time Complexity**: O(n × W) where n is the number of items and W is the capacity
- **Space Complexity**: O(n × W) for the DP table

## Technologies Used

- **Angular 21**: Modern web framework
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming
- **CSS3**: Responsive styling

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
