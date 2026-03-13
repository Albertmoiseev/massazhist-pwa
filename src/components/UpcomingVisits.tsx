import type { Patient } from "../types";

interface Props {
  patients: Patient[];
  onPatientClick: (id: string) => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ru-RU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function getRelativeDay(dateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  date.setHours(0, 0, 0, 0);
  const diff = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Сегодня";
  if (diff === 1) return "Завтра";
  if (diff < 0) return "Просрочено";
  return `через ${diff} дн.`;
}

export default function UpcomingVisits({ patients, onPatientClick }: Props) {
  const upcoming = patients
    .filter((p) => p.nextVisit)
    .map((p) => ({
      patient: p,
      date: p.nextVisit!,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (upcoming.length === 0) return null;

  return (
    <div className="upcoming-section">
      <h2 className="upcoming-title">Ближайшие визиты</h2>
      <div className="upcoming-list">
        {upcoming.map(({ patient, date }) => {
          const relative = getRelativeDay(date);
          const isToday = relative === "Сегодня";
          const isOverdue = relative === "Просрочено";
          const nextRec = patient.recommendations.find((r) => !r.completed);

          return (
            <div
              key={patient.id}
              className={`upcoming-card ${isToday ? "upcoming-today" : ""} ${isOverdue ? "upcoming-overdue" : ""}`}
              onClick={() => onPatientClick(patient.id)}
            >
              <div className="upcoming-date-block">
                <span className="upcoming-day">
                  {new Date(date).getDate()}
                </span>
                <span className="upcoming-month">
                  {new Date(date).toLocaleDateString("ru-RU", { month: "short" })}
                </span>
              </div>
              <div className="upcoming-info">
                <div className="upcoming-name">{patient.name}</div>
                <div className="upcoming-meta">
                  {nextRec && (
                    <span className="upcoming-focus">{nextRec.focus}</span>
                  )}
                  {nextRec && (
                    <span className="upcoming-duration">{nextRec.duration} мин</span>
                  )}
                </div>
              </div>
              <div className="upcoming-relative">
                <span className={`upcoming-badge ${isToday ? "badge-today" : ""} ${isOverdue ? "badge-overdue" : ""}`}>
                  {relative}
                </span>
                <span className="upcoming-time">{formatDate(date)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
