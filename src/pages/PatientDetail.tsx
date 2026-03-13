import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { patients } from "../data/mockData";
import RecommendationCard from "../components/RecommendationCard";
import "./PatientDetail.css";

export default function PatientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [historyOpen, setHistoryOpen] = useState(false);

  const patient = patients.find((p) => p.id === id);

  if (!patient) {
    return (
      <div className="detail-page">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Назад
        </button>
        <p className="empty-state">Пациент не найден</p>
      </div>
    );
  }

  const mh = patient.medicalHistory;
  const completed = patient.recommendations.filter((r) => r.completed).length;
  const total = patient.recommendations.length;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад
      </button>

      <div className="detail-header">
        <div className="detail-avatar">
          {patient.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div className="detail-info">
          <h1>{patient.name}</h1>
          <p>
            Возраст {patient.age} &middot; {patient.phone}
          </p>
          <p>
            Посл. визит: {new Date(patient.lastVisit).toLocaleDateString("ru-RU")}
          </p>
        </div>
      </div>

      <div className="detail-summary">
        <div className="summary-stat">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Завершено</span>
        </div>
        <div className="summary-stat">
          <span className="stat-value">{total - completed}</span>
          <span className="stat-label">Осталось</span>
        </div>
        <div className="summary-stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Всего</span>
        </div>
      </div>

      <div className="history-section">
        <button
          className="history-toggle"
          onClick={() => setHistoryOpen(!historyOpen)}
        >
          <span>Медицинская история</span>
          <span className={`toggle-icon ${historyOpen ? "open" : ""}`}>▸</span>
        </button>

        {historyOpen && (
          <div className="history-content">
            {mh.conditions.length > 0 && (
              <div className="history-group">
                <h4>Заболевания</h4>
                <div className="history-tags">
                  {mh.conditions.map((c) => (
                    <span key={c} className="history-tag tag-condition">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mh.painAreas.length > 0 && (
              <div className="history-group">
                <h4>Зоны боли</h4>
                <div className="history-tags">
                  {mh.painAreas.map((a) => (
                    <span key={a} className="history-tag tag-pain">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mh.allergies.length > 0 && (
              <div className="history-group">
                <h4>Аллергии</h4>
                <div className="history-tags">
                  {mh.allergies.map((a) => (
                    <span key={a} className="history-tag tag-allergy">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mh.medications.length > 0 && (
              <div className="history-group">
                <h4>Препараты</h4>
                <div className="history-tags">
                  {mh.medications.map((m) => (
                    <span key={m} className="history-tag tag-med">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mh.notes && (
              <div className="history-group">
                <h4>Заметки</h4>
                <p className="history-notes">{mh.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <h2 className="rec-section-title">Программа массажа</h2>

      <div className="rec-list">
        {patient.recommendations.map((rec) => (
          <RecommendationCard key={rec.id} recommendation={rec} />
        ))}
      </div>
    </div>
  );
}
