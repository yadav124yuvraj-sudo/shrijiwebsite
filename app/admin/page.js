'use client';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, updateDoc, deleteDoc, doc, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('Repair');
  const [data, setData] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      
      // Real-time listener for bookings
      const qBookings = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const unsubscribeBookings = onSnapshot(qBookings, (querySnapshot) => {
        const bookingsList = [];
        querySnapshot.forEach((doc) => {
          bookingsList.push({ dbId: doc.id, ...doc.data() });
        });
        setData(bookingsList);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching bookings:", error);
        setLoading(false);
      });

      return () => unsubscribeBookings();
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') { // Mock authentication
      setIsAuthenticated(true);
    } else {
      alert('Incorrect Password');
    }
  };

  const updateStatus = async (dbId, newStatus) => {
    try {
      const docRef = doc(db, 'bookings', dbId);
      await updateDoc(docRef, { status: newStatus });
    } catch (err) {
      console.error("Error updating document: ", err);
      alert('Failed to update status.');
    }
  };

  const deleteRecord = async (dbId) => {
    if (confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteDoc(doc(db, 'bookings', dbId));
      } catch (err) {
        console.error("Error deleting document: ", err);
        alert('Failed to delete record.');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', maxWidth: '400px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label>Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="Enter admin123" 
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  const filteredData = data.filter(item => item.type === activeTab);

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary)' }}>Admin Dashboard</h1>
        <button onClick={() => setIsAuthenticated(false)} className="btn btn-outline">Logout</button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', overflowX: 'auto' }}>
        {['Repair', 'Course', 'Form Fill', 'Reviews'].map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            style={{ 
              padding: '0.5rem 1rem', 
              background: 'none', 
              border: 'none', 
              borderBottom: activeTab === tab ? '2px solid var(--secondary)' : 'none',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              color: activeTab === tab ? 'var(--primary)' : 'var(--text-light)',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading && <div style={{textAlign: 'center', padding: '2rem'}}><span className="spinner" style={{borderColor: 'var(--primary)', borderTopColor: 'transparent'}}></span></div>}

      {!loading && activeTab === 'Reviews' ? (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Manage Testimonials</h3>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
            In a full database integration, you would add new customer reviews here, and they would instantly appear on the Homepage Testimonials section.
          </p>
          <button className="btn btn-primary" onClick={() => alert('Add Review functionality can be expanded here.')}>+ Add New Review</button>
        </div>
      ) : !loading && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-light)' }}>No records found.</td></tr>
              ) : filteredData.map(item => (
                <tr key={item.dbId}>
                  <td style={{ fontWeight: '500' }}>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.phone}</td>
                  <td>
                    {item.type === 'Repair' && <span>{item.device} - {item.desc}</span>}
                    {item.type === 'Course' && <span>{item.course} - Batch: {item.batch}</span>}
                    {item.type === 'Form Fill' && <span>{item.formType} - {item.details}</span>}
                  </td>
                  <td>
                    <select 
                      value={item.status} 
                      onChange={e => updateStatus(item.dbId, e.target.value)}
                      style={{ 
                        padding: '0.25rem', 
                        borderRadius: '4px',
                        border: '1px solid var(--border)',
                        backgroundColor: item.status === 'READY' ? '#dcfce7' : item.status === 'IN PROGRESS' ? '#fef08a' : '#f1f5f9'
                      }}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="IN PROGRESS">IN PROGRESS</option>
                      <option value="READY">READY / DONE</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <button onClick={() => deleteRecord(item.dbId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', textDecoration: 'underline' }}>Delete</button>
                      
                      {/* WhatsApp Notify Button when READY */}
                      {item.status === 'READY' && item.type === 'Repair' && (
                        <a 
                          href={`https://wa.me/91${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${item.name}, your ${item.device} is ready for pickup at Shriji Computer! Ticket ID: ${item.id}`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline"
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}
                        >
                          Notify 🟢
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
