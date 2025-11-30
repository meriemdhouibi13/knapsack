export interface Item {
  name: string;
  weight: number;
  value: number;
}

export interface KnapsackResult {
  maxValue: number;
  selectedItems: Item[];
  dpTable: number[][];
}
