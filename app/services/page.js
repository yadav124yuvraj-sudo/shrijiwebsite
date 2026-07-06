'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'services'));
        const servicesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setServices(servicesData);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div>
      <section style={{ backgroundColor: 'var(--background)', padding: '4rem 1rem', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '2.5rem' }}>Professional Repair Services</h1>
          <p style={{ color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto' }}>
            From shattered screens to corrupted hard drives, our expert technicians can fix it all.
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 1rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <span className="spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent', width: '40px', height: '40px' }}></span>
            <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
            <p>No services available at the moment. Please check back later.</p>
          </div>
        ) : (
          <div className="grid">
            {services.map(s => (
              <div key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '1.25rem' }}>{s.name}</h3>
                <p style={{ color: 'var(--text-light)', flexGrow: 1, marginBottom: '1.5rem' }}>{s.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Starting at:</span>
                  <span style={{ backgroundColor: '#e2e8f0', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.875rem' }}>{s.price}</span>
                </div>
                <Link href={`/book-repair?service=${encodeURIComponent(s.name)}`} className="btn btn-outline" style={{ display: 'block', width: '100%' }}>Book This Service</Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '4rem 1rem' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--secondary)', marginBottom: '3rem', fontSize: '2rem' }}>Why Choose Us?</h2>
          <div className="grid">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛡️</div>
              <h3>90-Day Warranty</h3>
              <p style={{ color: '#cbd5e1', marginTop: '0.5rem' }}>Peace of mind with every repair.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👨‍💻</div>
              <h3>Expert Technicians</h3>
              <p style={{ color: '#cbd5e1', marginTop: '0.5rem' }}>Years of certified experience.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚙️</div>
              <h3>Genuine Parts</h3>
              <p style={{ color: '#cbd5e1', marginTop: '0.5rem' }}>We never compromise on quality.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚡</div>
              <h3>Quick Turnaround</h3>
              <p style={{ color: '#cbd5e1', marginTop: '0.5rem' }}>Get your device back faster.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
