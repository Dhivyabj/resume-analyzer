export default function ResumeDetailsModal({ resume, onClose }) {
  if (!resume) return null;

  return (
    <div className="modal">
      <button onClick={onClose}>Close</button>
      <h3>Resume Summary</h3>
      <p>{resume.summary}</p>

      <h4>Skills Extracted</h4>
      <ul>
        {resume.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}