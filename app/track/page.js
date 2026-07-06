'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

function TrackContent() {
  const searchParams = useSearchParams();
  const ticketId = searchParams.get('id');
  const [ticketData, setTicketData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTicket() {
      if (ticketId) {
        try {
          const q = query(collection(db, 'bookings'), where("id", "==", ticketId));
          const querySnapshot = await getDocs(q);
          if (!querySnapshot.empty) {
            setTicketData(querySnapshot.docs[0].data());
          }
        } catch (error) {
          console.error("Error fetching ticket:", error);
        }
      }
      setLoading(false);
    }
    fetchTicket();
  }, [ticketId]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}><span className="spinner" style={{borderColor: 'var(--primary)', borderTopColor: 'transparent'}}></span></div>;
  }

  if (!ticketId || !ticketData) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Track Your Request</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>Ticket not found or no Ticket ID provided.</p>
        <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <form action="/track" method="GET" style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="text" name="id" className="form-control" placeholder="Enter Ticket ID (e.g. SC-12345)" required />
            <button type="submit" className="btn btn-primary">Track</button>
          </form>
        </div>
      </div>
    );
  }

  const statusList = ['PENDING', 'IN PROGRESS', 'READY'];
  const currentIndex = statusList.indexOf(ticketData.status);

  return (
    <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
      <h1 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textAlign: 'center' }}>Tracking Request: {ticketData.id}</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Customer Details</h3>
        <p><strong>Name:</strong> {ticketData.name}</p>
        <p><strong>Phone:</strong> {ticketData.phone}</p>
        <p><strong>Type:</strong> {ticketData.type}</p>
        {ticketData.type === 'Repair' && <p><strong>Device:</strong> {ticketData.device} - {ticketData.desc}</p>}
        {ticketData.type === 'Course' && <p><strong>Course:</strong> {ticketData.course} ({ticketData.batch})</p>}
        {ticketData.type === 'Form Fill' && <p><strong>Form:</strong> {ticketData.formType}</p>}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>Current Status</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          {/* Progress Bar Line */}
          <div style={{ position: 'absolute', top: '15px', left: '10%', right: '10%', height: '4px', backgroundColor: 'var(--border)', zIndex: 1 }}></div>
          <div style={{ position: 'absolute', top: '15px', left: '10%', width: currentIndex === 0 ? '0%' : currentIndex === 1 ? '40%' : '80%', height: '4px', backgroundColor: 'var(--secondary)', zIndex: 2, transition: 'width 0.3s' }}></div>

          {statusList.map((step, index) => {
            const isActive = index <= currentIndex;
            return (
              <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
                <div style={{ 
                  width: '34px', height: '34px', borderRadius: '50%', 
                  backgroundColor: isActive ? 'var(--secondary)' : 'var(--card-bg)',
                  border: `4px solid ${isActive ? 'var(--secondary)' : 'var(--border)'}`,
                  marginBottom: '0.5rem'
                }}></div>
                <span style={{ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'var(--primary)' : 'var(--text-light)', fontSize: '0.875rem' }}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
        
        {ticketData.status === 'READY' && (
          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '4px', textAlign: 'center', fontWeight: 'bold' }}>
            Your request is ready! Please visit the store.
          </div>
        )}
      </div>
    </div>
  );
}

export default function Track() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '4rem' }}><span className="spinner"></span></div>}>
      <TrackContent />
    </Suspense>
  );
}
