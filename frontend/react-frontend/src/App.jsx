import axios from 'axios';
import { BrowserRouter } from "react-router-dom";
import { useState } from 'react';

export default function FileUpload({ onUpload }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('resume', file);
    const res = await axios.post('/resume/upload', formData);
    onUpload(res.data);
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
