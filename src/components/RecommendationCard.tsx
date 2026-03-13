import type { MassageRecommendation } from "../types";

interface Props {
  recommendation: MassageRecommendation;
}

const pressureLabel = { light: "Лёгкое", medium: "Среднее", firm: "Сильное" };

export default function RecommendationCard({ recommendation: r }: Props) {
  return (
    <div className={`rec-card ${r.completed ? "rec-completed" : ""}`}>
      <div className="rec-header">
        <div className="rec-session">
          <span className="rec-number">Сеанс {r.sessionNumber}</span>
          {r.completed && <span className="rec-badge">Завершён</span>}
        </div>
        <div className="rec-header-right">
          {r.date && (
            <span className="rec-date">
              {new Date(r.date).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "short",
              })}
            </span>
          )}
          <span className="rec-duration">{r.duration} мин</span>
        </div>
      </div>

      <h4 className="rec-focus">{r.focus}</h4>

      <div className="rec-detail">
        <span className="rec-label">Техники</span>
        <div className="rec-tags">
          {r.techniques.map((t) => (
            <span key={t} className="rec-tag">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="rec-detail">
        <span className="rec-label">Давление</span>
        <span className={`rec-pressure rec-pressure-${r.pressure}`}>
          {pressureLabel[r.pressure]}
        </span>
      </div>

      {r.precautions.length > 0 && (
        <div className="rec-detail rec-precautions">
          <span className="rec-label">Предостережения</span>
          <ul>
            {r.precautions.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="rec-detail">
        <span className="rec-label">Заметки</span>
        <p className="rec-notes">{r.notes}</p>
      </div>
    </div>
  );
}
