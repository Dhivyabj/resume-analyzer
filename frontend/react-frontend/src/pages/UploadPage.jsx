import { useState } from 'react';
import FileUpload from '../components/FileUpload';
import ResumeDetailsModal from '../components/ResumeDetailsModal';
import Navbar from '../components/Navbar';


export default function UploadPage() {
  const [uploadedResume, setUploadedResume] = useState(null);

  return (
    <div className="page">
         <Navbar />

      <h2>Upload Resume</h2>
      <FileUpload onUpload={setUploadedResume} />
      <ResumeDetailsModal resume={uploadedResume} onClose={() => setUploadedResume(null)} />
    </div>
  );
}