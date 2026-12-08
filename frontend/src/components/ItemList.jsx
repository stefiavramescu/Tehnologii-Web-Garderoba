import ItemCard from "./ItemCard.jsx";
import styles from "./ItemList.module.css";

export default function ItemList({ articole, items, onToggle, onDelete }) {
  const listData = articole ?? items ?? [];

  if (listData.length === 0) {
    return (
      <p className={styles.empty} data-testid="empty">
        Nu există piese în această selecție a garderobei.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {listData.map((entry) => (
        <ItemCard
          key={entry.id}
          task={entry}
          item={entry}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}