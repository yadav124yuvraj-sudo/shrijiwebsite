'use client';
import { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Forms() {
  const [formData, setFormData] = useState({ name: '', phone: '', formType: '', details: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formTypes = [
    'University Exam Form',
    'Scholarship Application',
    'Passport Application',
    'PAN Card Application',
    'Driving License Form',
    'Government Job Application',
    'Other (Please specify in details)'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const requestId = 'FR-' + Math.floor(10000 + Math.random() * 90000);
    
    try {
      await addDoc(collection(db, 'bookings'), {
        id: requestId,
        ...formData,
        type: 'Form Fill',
        status: 'PENDING',
        createdAt: serverTimestamp()
      });
      
      alert(`Form request submitted! We will contact you at ${formData.phone} shortly to collect the required documents.`);
      setFormData({ name: '', phone: '', formType: '', details: '' });
    } catch (err) {
      console.error('Error adding form request: ', err);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
      
      <div style={{ flex: '1 1 400px' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>Online Form Filling Services</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '1.125rem' }}>
          Don't let complex forms stress you out. Provide us your details and our experts will fill out your important applications accurately to avoid rejections.
        </p>
        
        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Forms We Commonly Handle:</h3>
        <ul style={{ listStylePosition: 'inside', color: 'var(--text-light)', display: 'grid', gap: '0.75rem', marginBottom: '2rem' }}>
          <li>🎓 University / College Admissions & Exams</li>
          <li>📝 Competitive Exam Applications (UPSC, SSC, Banking)</li>
          <li>🛂 Passport & Visa Applications</li>
          <li>💳 PAN Card / Aadhaar Updates</li>
          <li>📜 Scholarship & Government Schemes</li>
          <li>🚗 Driving License Applications</li>
        </ul>
      </div>

      <div className="card" style={{ flex: '1 1 400px' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Submit a Request</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" className="form-control" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Form Type</label>
            <select className="form-control" required value={formData.formType} onChange={e => setFormData({...formData, formType: e.target.value})}>
              <option value="">Select the form you need help with...</option>
              {formTypes.map(ft => <option key={ft} value={ft}>{ft}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Additional Details (Optional)</label>
            <textarea className="form-control" rows="3" placeholder="Any specific requirements or questions?" value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})}></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }} disabled={isSubmitting}>
            {isSubmitting ? <span className="spinner"></span> : 'Request Assistance'}
          </button>
        </form>
      </div>

    </div>
  );
}
