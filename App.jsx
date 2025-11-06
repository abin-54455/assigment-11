import React, { useEffect, useState } from "react";
import ResumeCard from "./ResumeCard";
import "./App.css";

function App() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/resumes")
      .then((res) => res.json())
      .then((data) => setResumes(data))
      .catch((err) => console.error("Error fetching resumes:", err));
  }, []);

  return (
    <div className="app">
      <h1 className="title">📄 My Resume</h1>
      {resumes.length === 0 ? (
        <p className="loading">Loading resume...</p>
      ) : (
        resumes.map((resume) => (
          <ResumeCard key={resume._id} resume={resume} />
        ))
      )}
    </div>
  );
}

export default App;
