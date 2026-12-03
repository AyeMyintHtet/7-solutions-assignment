import type { TodoItem } from "./types";

export const initialItems: TodoItem[] = [
  { name: "Apple", category: "Fruit" },
  { name: "Broccoli", category: "Vegetable" },
  { name: "Mushroom", category: "Vegetable" },
  { name: "Banana", category: "Fruit" },
  { name: "Tomato", category: "Vegetable" },
  { name: "Orange", category: "Fruit" },
  { name: "Mango", category: "Fruit" },
  { name: "Pineapple", category: "Fruit" },
  { name: "Cucumber", category: "Vegetable" },
  { name: "Watermelon", category: "Fruit" },
  { name: "Carrot", category: "Vegetable" },
];

export function getItemButtonId(name: string) {
  return `todo-item-${name}`;
}
