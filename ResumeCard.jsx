import React from "react";
import "./App.css";

function ResumeCard({ resume }) {
  return (
    <div className="resume-card">
      <h2>{resume.name}</h2>
      <p><strong>Email:</strong> {resume.email}</p>
      <p><strong>Phone:</strong> {resume.phone}</p>
      <p><strong>LinkedIn:</strong> <a href={resume.linkedin}>{resume.linkedin}</a></p>
      <p><strong>Location:</strong> {resume.location?.city}, {resume.location?.state}, {resume.location?.country}</p>
      <p><strong>Date of Birth:</strong> {resume.dob}</p>
      <p><strong>Nationality:</strong> {resume.nationality}</p>
      <p><strong>Status:</strong> {resume.status}</p>
      <h3>🎯 Objective</h3>
      <p>{resume.objective}</p>

      <h3>🎓 Education</h3>
      <ul>
        {resume.education?.map((edu, i) => (
          <li key={i}>
            {edu.degree} - {edu.institution} ({edu.year}) — {edu.completion}%
          </li>
        ))}
      </ul>

      <h3>🧠 Skills</h3>
      <ul>{resume.skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>

      <h3>💬 Languages Known</h3>
      <ul>{resume.languages_known?.map((l, i) => <li key={i}>{l}</li>)}</ul>

      <h3>🏅 Certifications</h3>
      <ul>
        {resume.certifications?.map((c, i) => (
          <li key={i}>{c.name} ({c.year}) — {c.details}</li>
        ))}
      </ul>

      <h3>🧩 Core Competencies</h3>
      <ul>{resume.core_competencies?.map((c, i) => <li key={i}>{c}</li>)}</ul>

      <h3>💼 Projects</h3>
      <ul>
        {resume.projects?.map((p, i) => (
          <li key={i}>
            <strong>{p.name}</strong> ({p.year}) — {p.description}
            <br />
            <em>Skills gained:</em> {p.skills_gained.join(", ")}
          </li>
        ))}
      </ul>

      <h3>📌 Current Status</h3>
      <p>{resume.current_status}</p>

      <h3>🤝 Soft Skills</h3>
      <ul>{resume.soft_skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </div>
  );
}

export default ResumeCard;
