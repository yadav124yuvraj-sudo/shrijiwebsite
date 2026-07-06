'use client';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Loyalty/Referral Banner */}
      <div style={{ backgroundColor: 'var(--secondary)', color: 'var(--primary)', padding: '0.75rem', textAlign: 'center', fontWeight: 'bold' }}>
        🎁 Refer a friend and get 10% off your next repair or course!
      </div>

      {/* Hero Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '6rem 1rem', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>Shriji Computer</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', color: '#cbd5e1' }}>
            Your trusted partner for Tech Sales, Professional Repairs, and Advanced Computer Courses in Bayad.
          </p>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book-repair" className="btn btn-primary">{t('Book Repair')}</Link>
            <Link href="/courses" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Explore Courses</Link>
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="container" style={{ padding: '5rem 1rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: 'var(--primary)' }}>{t('Our Core Services')}</h2>
        <div className="grid">
          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Expert Repairs</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              We repair laptops, desktops, and mobile devices using genuine parts with a 90-day precision warranty.
            </p>
            <Link href="/services" className="btn btn-outline" style={{ display: 'block', width: '100%' }}>View Services</Link>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Computer Courses</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              Enroll in CCC, Tally, and Basic Computer courses to jumpstart your career with certified professionals.
            </p>
            <Link href="/courses" className="btn btn-outline" style={{ display: 'block', width: '100%' }}>View Courses</Link>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Online Form Filling</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              Get help filling out important government schemes, passports, and examination forms quickly and accurately.
            </p>
            <Link href="/forms" className="btn btn-outline" style={{ display: 'block', width: '100%' }}>Fill a Form</Link>
          </div>
        </div>
      </section>

      {/* Photo Gallery / Before-After Section */}
      <section style={{ backgroundColor: 'var(--background)', padding: '5rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: 'var(--primary)' }}>Inside Shriji Computer</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ height: '200px', backgroundColor: '#e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--text-light)' }}>[ Gallery Image {i} ]</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container" style={{ padding: '5rem 1rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: 'var(--primary)' }}>What Our Customers Say</h2>
        <div className="grid">
          {/* Static placeholders, will be dynamically replaced or augmented by DB in a real app */}
          {[
            { name: "Rahul P.", review: "Fixed my laptop screen in under 2 hours! Very professional and affordable.", rating: "⭐⭐⭐⭐⭐" },
            { name: "Sneha P.", review: "The Tally course was excellent. The instructor explained everything perfectly.", rating: "⭐⭐⭐⭐⭐" },
            { name: "Amit D.", review: "Great place for all form filling needs. Saved me a lot of time and hassle.", rating: "⭐⭐⭐⭐⭐" }
          ].map((t, idx) => (
            <div key={idx} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{t.rating}</div>
              <p style={{ fontStyle: 'italic', marginBottom: '1rem', color: 'var(--text-light)' }}>"{t.review}"</p>
              <h4 style={{ color: 'var(--primary)' }}>- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '5rem 1rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: 'var(--secondary)' }}>Frequently Asked Questions</h2>
          
          <details style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
            <summary style={{ fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>What is the turnaround time for laptop repairs?</summary>
            <p style={{ marginTop: '1rem', color: '#cbd5e1' }}>Most standard repairs, like screen or battery replacements, are completed within 24 to 48 hours depending on part availability.</p>
          </details>
          
          <details style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
            <summary style={{ fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>Do you provide a warranty on repairs?</summary>
            <p style={{ marginTop: '1rem', color: '#cbd5e1' }}>Yes! We offer a 90-day precision warranty on all hardware repairs and part replacements.</p>
          </details>

          <details style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
            <summary style={{ fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>Are course fees refundable?</summary>
            <p style={{ marginTop: '1rem', color: '#cbd5e1' }}>Course fees are non-refundable once the batch begins. However, you can transfer your enrollment to a future batch if needed.</p>
          </details>

          <details style={{ marginBottom: '1rem', paddingBottom: '1rem' }}>
            <summary style={{ fontSize: '1.25rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>What payment methods do you accept?</summary>
            <p style={{ marginTop: '1rem', color: '#cbd5e1' }}>We accept Cash, UPI (Google Pay, PhonePe), and all major Credit/Debit cards.</p>
          </details>

        </div>
      </section>

      {/* Visit Our Store Section */}
      <section style={{ backgroundColor: 'var(--background)', padding: '5rem 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '2.5rem' }}>Visit Our Store</h2>
            <p style={{ marginBottom: '0.75rem', fontSize: '1.125rem' }}><strong>Address:</strong> Main Bazar, Bayad, Gujarat 383325</p>
            <p style={{ marginBottom: '0.75rem', fontSize: '1.125rem' }}><strong>Hours:</strong> Mon - Sat: 10:00 AM - 8:00 PM</p>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}><strong>Phone:</strong> +91 94285 23958</p>
            <a href="https://wa.me/919428523958" target="_blank" rel="noreferrer" className="btn btn-primary">Chat on WhatsApp</a>
          </div>
          <div style={{ flex: '1 1 400px', height: '300px', backgroundColor: '#e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'var(--text-light)', fontWeight: 'bold' }}>[ Google Maps Embed ]</p>
          </div>
        </div>
      </section>
    </div>
  );
}
