import { useEffect, useLayoutEffect, useRef, useState } from "react";
import TodoColumn from "./TodoColumn";
import { getItemButtonId, initialItems } from "../todoItems";
import type { ListName, TodoBoardStyle, TodoItem, TodoLists } from "../types";

const RETURN_DELAY_MS = 5_000;

// Keep the progress bar and the return timer on the same duration.
const boardStyle: TodoBoardStyle = {
  "--return-delay": `${RETURN_DELAY_MS}ms`,
};

export default function TodoBoard() {
  const [lists, setLists] = useState<TodoLists>({
    main: initialItems,
    Fruit: [],
    Vegetable: [],
  });
  const [moveStatus, setMoveStatus] = useState("");
  const returnTimers = useRef(new Map<string, number>());
  const buttonIdToRefocus = useRef<string | null>(null);

  // Cancel any pending returns when the board is removed from the page.
  useEffect(() => {
    const timers = returnTimers.current;

    return () => {
      for (const timerId of timers.values()) {
        window.clearTimeout(timerId);
      }
      timers.clear();
    };
  }, []);

  // React creates a new button when an item moves to a different list.
  // Restore focus if the original button was focused before the move.
  useLayoutEffect(() => {
    const buttonId = buttonIdToRefocus.current;
    if (buttonId === null) return;

    const button = document.getElementById(buttonId);
    button?.focus({ preventScroll: true });
    buttonIdToRefocus.current = null;
  }, [lists]);

  /**
   * Move an item from its current list to the end of the destination list.
   * The `from` and `to` arguments are keys in `lists`.
   */
  function moveItem(item: TodoItem, from: ListName, to: ListName) {
    const buttonId = getItemButtonId(item.name);
    if (document.activeElement?.id === buttonId) {
      buttonIdToRefocus.current = buttonId;
    }

    setLists((currentLists) => ({
      ...currentLists,
      // The brackets use the list names passed as arguments, such as "main" and "Fruit".
      [from]: currentLists[from].filter((entry) => entry.name !== item.name),
      [to]: [...currentLists[to], item],
    }));

    // The status element announces the move to screen readers.
    const message = to === "main" ? "returned to the list" : `moved to ${to}`;
    setMoveStatus(`${item.name} ${message}.`);
  }

  // Both an expired timer and a second click return the item here.
  function returnToMainList(item: TodoItem) {
    returnTimers.current.delete(item.name);
    moveItem(item, item.category, "main");
  }

  // Passed to each TodoColumn as its onItemClick handler.
  function handleItemClick(item: TodoItem) {
    const timerId = returnTimers.current.get(item.name);

    // An active timer means the item is already in its category.
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      returnToMainList(item);
      return;
    }

    moveItem(item, "main", item.category);
    // Save this item's timer so a second click can cancel it.
    const newTimerId = window.setTimeout(
      () => returnToMainList(item),
      RETURN_DELAY_MS,
    );
    returnTimers.current.set(item.name, newTimerId);
  }

  return (
    <>
      <div className="board" id="board" style={boardStyle}>
        <TodoColumn
          id="todo"
          title="To sort"
          items={lists.main}
          emptyMessage="All items sorted."
          onItemClick={handleItemClick}
        />

        <div className="categories">
          <TodoColumn
            id="fruit"
            title="Fruit"
            items={lists.Fruit}
            emptyMessage="No fruit here yet."
            onItemClick={handleItemClick}
          />
          <TodoColumn
            id="vegetable"
            title="Vegetable"
            items={lists.Vegetable}
            emptyMessage="No vegetables here yet."
            onItemClick={handleItemClick}
          />
        </div>
      </div>

      <p className="visually-hidden" id="move-status" role="status">
        {moveStatus}
      </p>
    </>
  );
}
