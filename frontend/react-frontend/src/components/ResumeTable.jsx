export default function ResumeTable({ resumes, onSelect }) {
  return (
    <table>
      <thead>
        <tr><th>Filename</th><th>Uploaded At</th></tr>
      </thead>
      <tbody>
        {resumes.map(r => (
          <tr key={r.id} onClick={() => onSelect(r)}>
            <td>{r.filename}</td>
            <td>{new Date(r.uploaded_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}