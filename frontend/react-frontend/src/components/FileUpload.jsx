import { useState } from 'react';
import axios from 'axios';

export default function FileUpload({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append('resume', selectedFile);

    try {
      setLoading(true);
      setError(null);

      // Step 1: Upload resume
      const uploadRes = await axios.post('http://localhost:4000/resume/upload', formData);
      const uploadedFilename = uploadRes.data.filename;

      // Step 2: Trigger analysis
      const analysisRes = await axios.post('http://localhost:4000/resume/analyze', {
        filename: uploadedFilename
      });

      // Step 3: Pass analysis result to parent
      onUpload(analysisRes.data);
    } catch (err) {
      console.error("Upload or analysis failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-box">
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Uploading...' : 'Upload & Analyze'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}