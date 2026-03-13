import type { Patient } from "../types";

interface Props {
  patient: Patient;
  onClick: () => void;
}

export default function PatientCard({ patient, onClick }: Props) {
  const remaining = patient.recommendations.filter((r) => !r.completed).length;
  const total = patient.recommendations.length;
  const completed = total - remaining;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="patient-card" onClick={onClick}>
      <div className="patient-card-avatar">
        {patient.name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>
      <div className="patient-card-info">
        <h3>{patient.name}</h3>
        <p className="patient-card-meta">
          Возраст {patient.age} &middot; Посл. визит:{" "}
          {new Date(patient.lastVisit).toLocaleDateString("ru-RU")}
        </p>
        <div className="patient-card-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-text">
            {completed}/{total} сеансов
          </span>
        </div>
      </div>
      <div className="patient-card-arrow">›</div>
    </div>
  );
}
