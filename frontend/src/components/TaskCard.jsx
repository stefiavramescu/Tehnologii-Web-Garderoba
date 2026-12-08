export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <li
      className={task.gata ? "task-card done" : "task-card"}
      data-testid="item"
      data-id={task.id}
    >
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.gata}
          onChange={() => onToggle(task.id)}
          data-testid="item-toggle"
        />
        <div>
          <h3 data-testid="item-title">{task.titlu || task.denumire}</h3>
          <span className="badge-season">Sezon: {task.sezon}</span>
        </div>
      </label>
      <button
        className="btn-delete-lux"
        onClick={() => onDelete(task.id)}
        aria-label={`Șterge ${task.titlu || task.denumire}`}
        data-testid="item-delete"
      >
        ✕ Șterge
      </button>
    </li>
  );
}