'use client';
import { useState, useEffect } from 'react';
import { db, storage } from '../lib/firebase';
import { collection, addDoc, deleteDoc, updateDoc, doc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('Bookings');
  
  const [bookings, setBookings] = useState([]);
  const [products, setProducts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [services, setServices] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  // Form states for adding new items
  const [newProduct, setNewProduct] = useState({ name: '', price: '', spec: '', type: 'Laptops', image: '' });
  const [newCourse, setNewCourse] = useState({ name: '', duration: '', fee: '', timing: '', highlights: '' });
  const [newService, setNewService] = useState({ name: '', desc: '', price: 'Get Quote' });

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      
      const unsubs = [];
      
      // Bookings
      const qBookings = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      unsubs.push(onSnapshot(qBookings, snap => {
        setBookings(snap.docs.map(doc => ({ dbId: doc.id, ...doc.data() })));
      }));

      // Products
      unsubs.push(onSnapshot(collection(db, 'products'), snap => {
        setProducts(snap.docs.map(doc => ({ dbId: doc.id, ...doc.data() })));
      }));

      // Courses
      unsubs.push(onSnapshot(collection(db, 'courses'), snap => {
        setCourses(snap.docs.map(doc => ({ dbId: doc.id, ...doc.data() })));
      }));

      // Services
      unsubs.push(onSnapshot(collection(db, 'services'), snap => {
        setServices(snap.docs.map(doc => ({ dbId: doc.id, ...doc.data() })));
      }));

      setLoading(false);
      return () => unsubs.forEach(unsub => unsub());
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') setIsAuthenticated(true);
    else alert('Incorrect Password');
  };

  const updateBookingStatus = async (dbId, newStatus) => {
    try { await updateDoc(doc(db, 'bookings', dbId), { status: newStatus }); }
    catch (err) { console.error(err); alert('Failed to update status.'); }
  };

  const deleteRecord = async (collectionName, dbId) => {
    if (confirm('Are you sure you want to delete this record?')) {
      try { await deleteDoc(doc(db, collectionName, dbId)); }
      catch (err) { console.error(err); alert('Failed to delete record.'); }
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      let imageUrl = newProduct.image;
      if (imageFile) {
        const fileRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(fileRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const productToAdd = { ...newProduct, image: imageUrl };
      await addDoc(collection(db, 'products'), productToAdd);
      
      setNewProduct({ name: '', price: '', spec: '', type: 'Laptops', image: '' });
      setImageFile(null);
      const fileInput = document.getElementById('productImageInput');
      if (fileInput) fileInput.value = '';
      
      alert('Product added successfully!');
    } catch (err) { 
      console.error(err); 
      alert('Failed to add product. If you see a storage/unauthorized error, please enable Firebase Storage in your console.'); 
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const courseToAdd = {
        ...newCourse,
        highlights: newCourse.highlights.split(',').map(h => h.trim())
      };
      await addDoc(collection(db, 'courses'), courseToAdd);
      setNewCourse({ name: '', duration: '', fee: '', timing: '', highlights: '' });
      alert('Course added successfully!');
    } catch (err) { console.error(err); alert('Failed to add course.'); }
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'services'), newService);
      setNewService({ name: '', desc: '', price: 'Get Quote' });
      alert('Service added successfully!');
    } catch (err) { console.error(err); alert('Failed to add service.'); }
  };

  const handleSeedData = async () => {
    if (!confirm('This will upload the default hardcoded items to the database. Are you sure?')) return;
    setSeeding(true);
    try {
      const defaultProducts = [
        { name: 'Refurbished Dell Latitude Core i5', price: '₹18,500', spec: '8GB RAM, 256GB SSD, Windows 10 Pro', type: 'Laptops', image: '/images/products/dell_laptop.png' },
        { name: 'HP Pavilion Core i3 (Used)', price: '₹15,000', spec: '4GB RAM, 1TB HDD, Good Condition', type: 'Laptops', image: '/images/products/hp_laptop.png' },
        { name: 'Logitech Wireless Mouse', price: '₹650', spec: '2.4GHz Wireless, 1 Year Warranty', type: 'Accessories', image: '/images/products/wireless_mouse.png' },
        { name: 'Epson L3210 EcoTank Printer', price: '₹12,500', spec: 'All-in-One Ink Tank Printer', type: 'Printers', image: '/images/products/epson_printer.png' },
        { name: 'Kingston 240GB SATA SSD', price: '₹1,500', spec: 'Boost your PC performance', type: 'Accessories', image: '/images/products/sata_ssd.png' },
        { name: 'Lenovo ThinkPad Backpack', price: '₹850', spec: 'Water-resistant, fits 15.6" laptops', type: 'Accessories', image: '/images/products/thinkpad_backpack.png' }
      ];
      const defaultCourses = [
        { name: 'CCC Certification', duration: '3 Months', fee: '₹2,500', timing: 'Morning (8am-10am) & Evening (5pm-7pm)', highlights: ['Basic Computer Fundamentals', 'Microsoft Office Suite', 'Internet & Email', 'Government Exam Prep'] },
        { name: 'Tally Prime with GST', duration: '2 Months', fee: '₹3,000', timing: 'Afternoon (2pm-4pm)', highlights: ['Accounting Basics', 'Inventory Management', 'GST Returns & E-Way Bill', 'Payroll Management'] },
        { name: 'Advanced Web Design', duration: '4 Months', fee: '₹5,000', timing: 'Evening (6pm-8pm)', highlights: ['HTML5, CSS3, JavaScript', 'React.js Basics', 'Responsive UI Design', 'Live Project Work'] }
      ];
      const defaultServices = [
        { name: 'Laptop Repair', desc: 'Screen replacement, battery issues, keyboard fix, motherboard repair.', price: 'Get Quote' },
        { name: 'Desktop Repair', desc: 'Hardware upgrades, power supply replacement, custom PC builds.', price: 'Get Quote' },
        { name: 'Mobile Repair', desc: 'Cracked screen replacement, battery replacement, water damage recovery.', price: 'Get Quote' },
        { name: 'Printer Repair', desc: 'Ink/Toner issues, paper jam fixes, connectivity troubleshooting.', price: 'Get Quote' },
        { name: 'Tech Support & OS', desc: 'Windows installation, virus removal, software troubleshooting, data recovery.', price: 'Get Quote' }
      ];

      for (let p of defaultProducts) await addDoc(collection(db, 'products'), p);
      for (let c of defaultCourses) await addDoc(collection(db, 'courses'), c);
      for (let s of defaultServices) await addDoc(collection(db, 'services'), s);
      
      alert('Database seeded successfully!');
    } catch (err) {
      console.error(err);
      alert('Error seeding database.');
    } finally {
      setSeeding(false);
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
              <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter admin123" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ color: 'var(--primary)' }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handleSeedData} className="btn btn-primary" disabled={seeding}>{seeding ? 'Seeding...' : 'Initialize Data (Run Once)'}</button>
          <button onClick={() => setIsAuthenticated(false)} className="btn btn-outline">Logout</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', overflowX: 'auto' }}>
        {['Bookings', 'Products', 'Courses', 'Services'].map(tab => (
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

      {loading ? (
        <div style={{textAlign: 'center', padding: '2rem'}}><span className="spinner"></span></div>
      ) : (
        <>
          {activeTab === 'Bookings' && (
            <div className="card" style={{ overflowX: 'auto' }}>
              <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Customer Bookings & Requests</h2>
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
                  {bookings.length === 0 ? <tr><td colSpan="6" style={{ textAlign: 'center' }}>No records found.</td></tr> : bookings.map(item => (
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
                          onChange={e => updateBookingStatus(item.dbId, e.target.value)}
                          style={{ padding: '0.25rem', borderRadius: '4px', backgroundColor: item.status === 'READY' ? '#dcfce7' : item.status === 'IN PROGRESS' ? '#fef08a' : '#f1f5f9' }}
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="IN PROGRESS">IN PROGRESS</option>
                          <option value="READY">READY / DONE</option>
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <button onClick={() => deleteRecord('bookings', item.dbId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', textDecoration: 'underline' }}>Delete</button>
                          {item.status === 'READY' && item.type === 'Repair' && (
                            <a href={`https://wa.me/91${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${item.name}, your ${item.device} is ready for pickup at Shriji Computer! Ticket ID: ${item.id}`)}`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Notify 🟢</a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'Products' && (
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <div className="card">
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Product</h2>
                <form onSubmit={handleAddProduct}>
                  <div className="form-group">
                    <label>Product Name</label>
                    <input type="text" className="form-control" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Price</label>
                    <input type="text" className="form-control" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Specifications</label>
                    <input type="text" className="form-control" required value={newProduct.spec} onChange={e => setNewProduct({...newProduct, spec: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input type="text" className="form-control" required value={newProduct.type} onChange={e => setNewProduct({...newProduct, type: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Product Image (Optional)</label>
                    <input 
                      id="productImageInput"
                      type="file" 
                      accept="image/*"
                      className="form-control" 
                      onChange={(e) => {
                        if (e.target.files[0]) {
                          setImageFile(e.target.files[0]);
                        }
                      }} 
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isUploading}>
                    {isUploading ? 'Uploading Image & Saving...' : 'Add Product'}
                  </button>
                </form>
              </div>
              <div className="card" style={{ overflowX: 'auto' }}>
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Existing Products</h2>
                <table>
                  <thead><tr><th>Name</th><th>Price</th><th>Action</th></tr></thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.dbId}>
                        <td>{p.name}</td>
                        <td>{p.price}</td>
                        <td><button onClick={() => deleteRecord('products', p.dbId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', textDecoration: 'underline' }}>Delete</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Courses' && (
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <div className="card">
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Course</h2>
                <form onSubmit={handleAddCourse}>
                  <div className="form-group">
                    <label>Course Name</label>
                    <input type="text" className="form-control" required value={newCourse.name} onChange={e => setNewCourse({...newCourse, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input type="text" className="form-control" required value={newCourse.duration} onChange={e => setNewCourse({...newCourse, duration: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Fee</label>
                    <input type="text" className="form-control" required value={newCourse.fee} onChange={e => setNewCourse({...newCourse, fee: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Timings/Batches</label>
                    <input type="text" className="form-control" required value={newCourse.timing} onChange={e => setNewCourse({...newCourse, timing: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Highlights (Comma separated)</label>
                    <input type="text" className="form-control" required placeholder="HTML, CSS, JS" value={newCourse.highlights} onChange={e => setNewCourse({...newCourse, highlights: e.target.value})} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Course</button>
                </form>
              </div>
              <div className="card" style={{ overflowX: 'auto' }}>
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Existing Courses</h2>
                <table>
                  <thead><tr><th>Name</th><th>Fee</th><th>Action</th></tr></thead>
                  <tbody>
                    {courses.map(c => (
                      <tr key={c.dbId}>
                        <td>{c.name}</td>
                        <td>{c.fee}</td>
                        <td><button onClick={() => deleteRecord('courses', c.dbId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', textDecoration: 'underline' }}>Delete</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Services' && (
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <div className="card">
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Service</h2>
                <form onSubmit={handleAddService}>
                  <div className="form-group">
                    <label>Service Name</label>
                    <input type="text" className="form-control" required value={newService.name} onChange={e => setNewService({...newService, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea className="form-control" required value={newService.desc} onChange={e => setNewService({...newService, desc: e.target.value})}></textarea>
                  </div>
                  <div className="form-group">
                    <label>Price</label>
                    <input type="text" className="form-control" required value={newService.price} onChange={e => setNewService({...newService, price: e.target.value})} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Service</button>
                </form>
              </div>
              <div className="card" style={{ overflowX: 'auto' }}>
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Existing Services</h2>
                <table>
                  <thead><tr><th>Name</th><th>Price</th><th>Action</th></tr></thead>
                  <tbody>
                    {services.map(s => (
                      <tr key={s.dbId}>
                        <td>{s.name}</td>
                        <td>{s.price}</td>
                        <td><button onClick={() => deleteRecord('services', s.dbId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', textDecoration: 'underline' }}>Delete</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
