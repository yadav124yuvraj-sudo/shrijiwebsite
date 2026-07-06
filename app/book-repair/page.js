'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function BookRepair() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', phone: '', device: '', desc: '', date: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Generate a human readable ticket ID for tracking
    const ticketId = 'SC-' + Math.floor(10000 + Math.random() * 90000);
    
    try {
      await addDoc(collection(db, 'bookings'), {
        id: ticketId,
        ...formData,
        type: 'Repair',
        status: 'PENDING',
        createdAt: serverTimestamp()
      });
      
      router.push(`/track?id=${ticketId}`);
    } catch (err) {
      console.error('Error adding document: ', err);
      setError('Failed to submit repair request. Please try again or contact us on WhatsApp.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 1rem', maxWidth: '600px' }}>
      <div className="card">
        <h1 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textAlign: 'center' }}>Book a Repair</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem', textAlign: 'center' }}>
          Fill out the form below. You will receive a Ticket ID to track your repair status.
        </p>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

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
            <label>Device Type</label>
            <select className="form-control" required value={formData.device} onChange={e => setFormData({...formData, device: e.target.value})}>
              <option value="">Select a device...</option>
              <option value="Laptop">Laptop</option>
              <option value="Desktop">Desktop PC</option>
              <option value="Mobile">Mobile Phone</option>
              <option value="Printer">Printer</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Problem Description</label>
            <textarea className="form-control" rows="3" required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})}></textarea>
          </div>
          <div className="form-group">
            <label>Preferred Drop-off Date</label>
            <input type="date" className="form-control" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} disabled={isSubmitting}>
            {isSubmitting ? <span className="spinner"></span> : 'Submit Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
