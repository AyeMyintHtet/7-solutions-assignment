import type { CSSProperties } from "react";

export type Category = "Fruit" | "Vegetable";

export type TodoItem = {
  name: string;
  category: Category;
};

export type ListName = "main" | Category;

export type TodoLists = Record<ListName, TodoItem[]>;

export type TodoColumnProps = {
  id: "todo" | "fruit" | "vegetable";
  title: string;
  items: TodoItem[];
  emptyMessage: string;
  onItemClick: (item: TodoItem) => void;
};

export type TodoBoardStyle = CSSProperties & { "--return-delay": string };
