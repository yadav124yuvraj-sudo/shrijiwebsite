'use client';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp } from 'firebase/firestore';

export default function Courses() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', batch: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'courses'));
        const coursesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCourses(coursesData);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleEnrollClick = (courseName) => {
    setSelectedCourse(courseName);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const enrollmentId = 'CE-' + Math.floor(10000 + Math.random() * 90000);
    
    try {
      await addDoc(collection(db, 'bookings'), {
        id: enrollmentId,
        ...formData,
        course: selectedCourse,
        type: 'Course',
        status: 'PENDING',
        createdAt: serverTimestamp()
      });
      
      alert(`Thank you ${formData.name}! Your enrollment request for ${selectedCourse} has been received.`);
      setModalOpen(false);
      setFormData({ name: '', phone: '', batch: '' });
    } catch (err) {
      console.error('Error adding course enrollment: ', err);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <section style={{ backgroundColor: 'var(--primary)', padding: '4rem 1rem', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '2.5rem' }}>Computer Training Courses</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: '#cbd5e1' }}>
            Upgrade your skills with our practical, career-oriented computer courses led by expert instructors.
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 1rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <span className="spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent', width: '40px', height: '40px' }}></span>
            <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>Loading courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
            <p>No courses available at the moment. Please check back later.</p>
          </div>
        ) : (
          <div className="grid">
            {courses.map(c => (
              <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>{c.name}</h2>
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ marginBottom: '0.5rem' }}><strong>Duration:</strong> {c.duration}</p>
                  <p style={{ marginBottom: '0.5rem' }}><strong>Fee:</strong> {c.fee}</p>
                  <p style={{ marginBottom: '0.5rem' }}><strong>Batches:</strong> {c.timing}</p>
                </div>
                <div style={{ flexGrow: 1, marginBottom: '2rem' }}>
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>Syllabus Highlights:</h4>
                  <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-light)' }}>
                    {c.highlights && c.highlights.map(h => <li key={h}>{h}</li>)}
                  </ul>
                </div>
                <button className="btn btn-primary" onClick={() => handleEnrollClick(c.name)} style={{ width: '100%' }}>Enroll Now</button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Enroll Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
            <button onClick={() => setModalOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-light)' }}>&times;</button>
            <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Enroll in {selectedCourse}</h2>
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
                <label>Preferred Batch</label>
                <select className="form-control" required value={formData.batch} onChange={e => setFormData({...formData, batch: e.target.value})}>
                  <option value="">Select a batch...</option>
                  <option value="Morning">Morning Batch</option>
                  <option value="Afternoon">Afternoon Batch</option>
                  <option value="Evening">Evening Batch</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }} disabled={isSubmitting}>
                {isSubmitting ? <span className="spinner"></span> : 'Submit Request'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
