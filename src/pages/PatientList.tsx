import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { patients } from "../data/mockData";
import PatientCard from "../components/PatientCard";
import UpcomingVisits from "../components/UpcomingVisits";
import "./PatientList.css";

export default function PatientList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="patient-list-page">
      <header className="page-header">
        <h1>Мои пациенты</h1>
        <p className="header-subtitle">{patients.length} пациентов</p>
      </header>

      <UpcomingVisits
        patients={patients}
        onPatientClick={(id) => navigate(`/patient/${id}`)}
      />

      <div className="search-bar">
        <input
          type="text"
          placeholder="Поиск пациентов..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="patient-list">
        {filtered.length === 0 ? (
          <p className="empty-state">Пациенты не найдены</p>
        ) : (
          filtered.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={() => navigate(`/patient/${patient.id}`)}
            />
          ))
        )}
      </div>
    </div>
  );
}
