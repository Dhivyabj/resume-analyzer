import { useState, useEffect } from 'react';
import axios from 'axios';
import ResumeTable from '../components/ResumeTable';
import ResumeDetailsModal from '../components/ResumeDetailsModal';
import Navbar from '../components/Navbar';


export default function HistoryPage() {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:4000/resume/history')
     .then(res => setResumes(res.data))
     .catch(err => console.error("Error fetching history:", err))
     .finally(() => setLoading(false));


  },[]);

  return (
  <div className="page">
    <Navbar />
    <h2>Resume History</h2>

    {loading ? (
      <p>Loading resumes...</p> // You can replace this with a spinner component
    ) : resumes.length === 0 ? (
      <p>No resumes found. Try uploading one!</p>
    ) : (
      <>
        <ResumeTable resumes={resumes} onSelect={setSelectedResume} />
        <ResumeDetailsModal
          resume={selectedResume}
          onClose={() => setSelectedResume(null)}
        />
      </>
    )}
  </div>
);
  
}