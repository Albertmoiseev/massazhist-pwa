import { HashRouter, Routes, Route } from "react-router-dom";
import PatientList from "./pages/PatientList";
import PatientDetail from "./pages/PatientDetail";
import "./App.css";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PatientList />} />
        <Route path="/patient/:id" element={<PatientDetail />} />
      </Routes>
    </HashRouter>
  );
}
