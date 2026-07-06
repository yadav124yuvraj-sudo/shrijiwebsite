import Link from 'next/link';

export default function Services() {
  const services = [
    { name: 'Laptop Repair', desc: 'Screen replacement, battery issues, keyboard fix, motherboard repair.', price: 'Get Quote' },
    { name: 'Desktop Repair', desc: 'Hardware upgrades, power supply replacement, custom PC builds.', price: 'Get Quote' },
    { name: 'Mobile Repair', desc: 'Cracked screen replacement, battery replacement, water damage recovery.', price: 'Get Quote' },
    { name: 'Printer Repair', desc: 'Ink/Toner issues, paper jam fixes, connectivity troubleshooting.', price: 'Get Quote' },
    { name: 'Tech Support & OS', desc: 'Windows installation, virus removal, software troubleshooting, data recovery.', price: 'Get Quote' },
  ];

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
        <div className="grid">
          {services.map(s => (
            <div key={s.name} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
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
