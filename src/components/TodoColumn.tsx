import { getItemButtonId } from "../todoItems";
import type { TodoColumnProps } from "../types";

export default function TodoColumn({
  id,
  title,
  items,
  emptyMessage,
  onItemClick,
}: TodoColumnProps) {
  const isCategory = id !== "todo";
  const headingId = `${id}-title`;

  return (
    <section
      className={isCategory ? `column column--${id}` : "column"}
      aria-labelledby={headingId}
    >
      <h2 id={headingId}>{title}</h2>
      <ul
        className={isCategory ? "items category-items" : "items"}
        id={`${id}-items`}
        role="list"
      >
        {items.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              className="item-button"
              id={getItemButtonId(item.name)}
              onClick={() => onItemClick(item)}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="empty-state">{emptyMessage}</p>}
    </section>
  );
}
