'use client';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link href="/" className="nav-brand">Shriji Computer</Link>
        <div className="nav-links">
          <Link href="/">{t('Home')}</Link>
          <Link href="/services">{t('Services')}</Link>
          <Link href="/courses">{t('Courses')}</Link>
          <Link href="/products">{t('Products')}</Link>
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value)} 
            style={{ 
              backgroundColor: 'transparent', 
              color: 'white', 
              border: '1px solid var(--border)', 
              padding: '0.25rem', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            <option value="en" style={{color: 'black'}}>English</option>
            <option value="hi" style={{color: 'black'}}>हिंदी</option>
            <option value="gu" style={{color: 'black'}}>ગુજરાતી</option>
          </select>
          <Link href="/book-repair" className="btn btn-primary" style={{padding: '0.5rem 1rem'}}>{t('Book Repair')}</Link>
        </div>
      </div>
    </nav>
  );
}
