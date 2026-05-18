import React, { useState, useEffect } from 'react';
import { Plane, MapPin, Calendar, Users, Star, CheckCircle, XCircle, LogOut, User, LayoutDashboard, Search } from 'lucide-react';
import { destinations, cities, formatCurrency } from './data';
import './index.css';

const App = () => {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'user', 'admin'
  const [user, setUser] = useState(null); // null if not logged in
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('travel_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedAdmin = localStorage.getItem('travel_admin');
    if (storedAdmin === 'true') setIsAdmin(true);

    const storedBookings = localStorage.getItem('travel_bookings');
    if (storedBookings) setBookings(JSON.parse(storedBookings));
  }, []);

  const saveBookings = (newBookings) => {
    setBookings(newBookings);
    localStorage.setItem('travel_bookings', JSON.stringify(newBookings));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loginUser = (name, email) => {
    const newUser = { name, email, memberSince: new Date().toISOString() };
    setUser(newUser);
    localStorage.setItem('travel_user', JSON.stringify(newUser));
    showToast('Successfully logged in!');
    setCurrentView('user');
  };

  const loginAdmin = (password) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('travel_admin', 'true');
      showToast('Admin logged in!');
      setCurrentView('admin');
    } else {
      showToast('Invalid admin password', 'error');
    }
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('travel_user');
    localStorage.removeItem('travel_admin');
    showToast('Logged out successfully');
    setCurrentView('home');
  };

  // --- Sub-Components ---

  const Navbar = () => (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', padding: '16px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => setCurrentView('home')}>
        <Plane size={32} className="text-saffron" />
        <h2 style={{ margin: 0, letterSpacing: '1px' }}>Incredible <span className="text-saffron">India</span></h2>
      </div>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center', fontWeight: '500' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('home')}>Home</span>
        {user && <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('user')}>My Bookings</span>}
        {isAdmin && <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('admin')}>Dashboard</span>}
        
        {user || isAdmin ? (
          <button className="btn btn-outline" style={{ padding: '8px 16px' }} onClick={logout}>
            <LogOut size={16} /> Logout
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-outline" style={{ padding: '8px 16px' }} onClick={() => setCurrentView('login')}>
              <User size={16} /> Login
            </button>
            <button className="btn btn-primary" style={{ padding: '8px 16px' }} onClick={() => {
              const pass = prompt('Admin Password (admin123):');
              if(pass) loginAdmin(pass);
            }}>
              <LayoutDashboard size={16} /> Admin
            </button>
          </div>
        )}
      </div>
    </nav>
  );

  const Home = () => (
    <div className="fade-in">
      {/* Hero Section */}
      <div style={{ 
        height: '85vh', 
        backgroundImage: 'linear-gradient(rgba(0, 61, 68, 0.5), rgba(0, 61, 68, 0.5)), url(https://source.unsplash.com/1600x900/?agra-taj-mahal)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{ fontSize: '4.5rem', marginBottom: '16px', color: 'white', textShadow: '2px 4px 8px rgba(0,0,0,0.3)' }}>Discover Incredible India</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '40px', fontWeight: '300', fontStyle: 'italic', letterSpacing: '1px' }}>A journey of a thousand miles begins with a single click</p>
        
        <div className="glass-panel delay-1 fade-in" style={{ padding: '24px', borderRadius: '12px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', maxWidth: '1000px', width: '100%' }}>
          <div style={{ flex: '1', minWidth: '150px', textAlign: 'left' }}>
            <label style={{ color: 'white' }}>From</label>
            <select>
              <option value="">Origin</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: '1', minWidth: '150px', textAlign: 'left' }}>
            <label style={{ color: 'white' }}>To</label>
            <select>
              <option value="">Destination</option>
              {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div style={{ flex: '1', minWidth: '150px', textAlign: 'left' }}>
            <label style={{ color: 'white' }}>Date</label>
            <input type="date" />
          </div>
          <div style={{ flex: '1', minWidth: '120px', textAlign: 'left' }}>
            <label style={{ color: 'white' }}>Passengers</label>
            <input type="number" min="1" max="10" defaultValue="1" />
          </div>
          <button className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>
            <Search size={20} /> Search Trips
          </button>
        </div>
      </div>

      {/* Featured Destinations */}
      <div style={{ padding: '80px 5%', backgroundColor: 'var(--color-cream)' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Featured Destinations</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {destinations.slice(0, 6).map((dest, idx) => (
            <div key={dest.id} className="fade-in" style={{ animationDelay: `${idx * 0.1}s`, backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', transition: 'var(--transition)', cursor: 'pointer' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ height: '240px', backgroundImage: `url(${dest.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{dest.name}</h3>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-saffron)', fontWeight: 'bold' }}><Star fill="currentColor" size={16} /> {dest.rating}</span>
                </div>
                <p style={{ color: 'var(--color-gray)', marginBottom: '16px' }}>Experience the beauty and culture of {dest.name}.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '600', color: 'var(--color-teal-dark)', fontSize: '1.1rem' }}>From {formatCurrency(dest.price)}</span>
                  <button className="btn btn-outline" style={{ padding: '6px 16px', fontSize: '0.9rem' }} onClick={() => user ? setCurrentView('user') : setCurrentView('login')}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Routes */}
      <div style={{ padding: '80px 5%', backgroundColor: 'white' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Popular Routes</h2>
        <div style={{ display: 'flex', overflowX: 'auto', gap: '24px', paddingBottom: '24px' }}>
          {[
            { from: 'Delhi', to: 'Manali', price: 1499, img: 'https://source.unsplash.com/400x300/?manali-himalayas-snow' },
            { from: 'Mumbai', to: 'Goa', price: 2999, img: 'https://source.unsplash.com/400x300/?goa-beach-india' },
            { from: 'Bangalore', to: 'Mysore', price: 999, img: 'https://source.unsplash.com/400x300/?mysore-palace' },
            { from: 'Delhi', to: 'Agra', price: 1299, img: 'https://source.unsplash.com/400x300/?agra-taj-mahal' }
          ].map((route, i) => (
            <div key={i} style={{ minWidth: '300px', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-gray-light)' }}>
              <img src={route.img} alt={route.to} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <div style={{ fontWeight: '600', fontSize: '1.2rem', marginBottom: '8px' }}>{route.from} ➔ {route.to}</div>
                <div style={{ color: 'var(--color-saffron)', fontWeight: 'bold' }}>From {formatCurrency(route.price)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: '80px 5%', backgroundColor: 'var(--color-teal-dark)', color: 'white' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px', color: 'white' }}>What Our Travelers Say</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {[
            { text: "The booking process was incredibly smooth. My trip to Kerala was unforgettable!", author: "Priya S." },
            { text: "Luxury travel made easy. Highly recommend their business class options.", author: "Rahul M." },
            { text: "Customer service is top-notch. They handled my cancellation without any hassle.", author: "Anita D." }
          ].map((test, i) => (
            <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '32px', borderRadius: '12px', fontStyle: 'italic' }}>
              <p style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>"{test.text}"</p>
              <div style={{ fontWeight: 'bold', color: 'var(--color-gold)' }}>— {test.author}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Login = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    
    return (
      <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
        <div className="glass-panel" style={{ padding: '40px', borderRadius: '16px', width: '100%', maxWidth: '400px', backgroundColor: 'white' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '2rem' }}>Welcome Back</h2>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john@example.com" />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }} 
            onClick={() => {
              if (name && email) loginUser(name, email);
              else showToast('Please enter name and email', 'error');
            }}>
            Login / Register
          </button>
        </div>
      </div>
    );
  };

  const UserDashboard = () => {
    const [formData, setFormData] = useState({
      origin: '', destination: '', date: '', passengers: 1, class: 'Economy', tripType: 'One-way'
    });
    const [showModal, setShowModal] = useState(false);
    const [bookedId, setBookedId] = useState('');

    const classMultiplier = { 'Economy': 1, 'Business': 2.5, 'First Class': 4.5 };
    const myBookings = bookings.filter(b => b.email === user.email);

    const handleBook = () => {
      if (!formData.origin || !formData.destination || !formData.date) {
        showToast('Please fill all required fields', 'error');
        return;
      }
      
      const destData = destinations.find(d => d.name === formData.destination);
      const basePrice = destData ? destData.price : 2999;
      const finalPrice = basePrice * formData.passengers * classMultiplier[formData.class] * (formData.tripType === 'Round-trip' ? 1.8 : 1);
      
      const newBooking = {
        id: `BK-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(Math.random()*1000).toString().padStart(3,'0')}`,
        email: user.email,
        ...formData,
        price: finalPrice,
        status: 'Pending',
        bookingDate: new Date().toISOString()
      };
      
      saveBookings([newBooking, ...bookings]);
      setBookedId(newBooking.id);
      setShowModal(true);
    };

    const handleCancel = (id) => {
      if(window.confirm('Are you sure you want to cancel this booking?')) {
        saveBookings(bookings.map(b => b.id === id ? {...b, status: 'Cancelled'} : b));
        showToast('Booking cancelled successfully');
      }
    };

    return (
      <div className="fade-in" style={{ padding: '40px 5%', maxWidth: '1200px', margin: '0 auto' }}>
        {/* User Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px', backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-teal-light)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-teal)' }}>
            <User size={40} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>Hello, {user.name}</h2>
            <p style={{ color: 'var(--color-gray)', margin: '4px 0 0 0' }}>{user.email} • Member since {new Date(user.memberSince).getFullYear()}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {/* Booking Form */}
          <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Book a Trip</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Trip Type</label>
                <div style={{ display: 'flex', gap: '16px' }}>
                  {['One-way', 'Round-trip'].map(type => (
                    <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'normal' }}>
                      <input type="radio" name="tripType" style={{ width: 'auto' }} checked={formData.tripType === type} onChange={() => setFormData({...formData, tripType: type})} /> {type}
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Origin</label>
                <select value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})}>
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Destination</label>
                <select value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})}>
                  <option value="">Select Destination</option>
                  {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Travel Date</label>
                <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Passengers</label>
                <input type="number" min="1" max="10" value={formData.passengers} onChange={e => setFormData({...formData, passengers: parseInt(e.target.value)})} />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Class</label>
                <select value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})}>
                  <option value="Economy">Economy</option>
                  <option value="Business">Business</option>
                  <option value="First Class">First Class</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '24px', padding: '14px' }} onClick={handleBook}>
              Book Now
            </button>
          </div>

          {/* My Bookings */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>My Bookings</h3>
            {myBookings.length === 0 ? (
              <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', textAlign: 'center', color: 'var(--color-gray)' }}>
                <Plane size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                <p>You have no bookings yet. Time to plan a trip!</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>ID / Route</th>
                      <th>Details</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myBookings.map(b => (
                      <tr key={b.id}>
                        <td>
                          <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{b.id}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--color-gray)' }}>{b.origin} → {b.destination}</div>
                        </td>
                        <td style={{ fontSize: '0.9rem' }}>
                          <div>{new Date(b.date).toLocaleDateString()}</div>
                          <div style={{ color: 'var(--color-gray)' }}>{b.passengers} pax • {b.class}</div>
                        </td>
                        <td style={{ fontWeight: '600' }}>{formatCurrency(b.price)}</td>
                        <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                        <td>
                          {b.status !== 'Cancelled' && (
                            <button className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '0.8rem', color: '#c0392b', borderColor: '#c0392b' }} onClick={() => handleCancel(b.id)}>Cancel</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Confirmation Modal */}
        {showModal && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={() => setShowModal(false)}>
            <div className="fade-in" style={{ backgroundColor: 'white', padding: '48px', borderRadius: '16px', textAlign: 'center', maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
              <CheckCircle size={64} color="#27ae60" style={{ margin: '0 auto 24px auto' }} />
              <h3 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Booking Confirmed!</h3>
              <p style={{ color: 'var(--color-gray)', marginBottom: '24px' }}>Your trip has been successfully booked.</p>
              <div style={{ backgroundColor: 'var(--color-cream)', padding: '16px', borderRadius: '8px', marginBottom: '32px', fontWeight: '600', fontSize: '1.2rem', letterSpacing: '1px' }}>
                {bookedId}
              </div>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>Awesome</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const AdminDashboard = () => {
    const totalRevenue = bookings.filter(b => b.status === 'Confirmed' || b.status === 'Pending').reduce((sum, b) => sum + b.price, 0);
    const activeUsers = new Set(bookings.map(b => b.email)).size;
    const cancelled = bookings.filter(b => b.status === 'Cancelled').length;

    const handleApprove = (id) => {
      saveBookings(bookings.map(b => b.id === id ? {...b, status: 'Confirmed'} : b));
      showToast('Booking approved');
    };

    const handleDelete = (id) => {
      if(window.confirm('Delete this booking permanently?')) {
        saveBookings(bookings.filter(b => b.id !== id));
        showToast('Booking deleted');
      }
    };

    return (
      <div className="fade-in" style={{ padding: '40px 5%', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '32px' }}>Admin Dashboard</h2>
        
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          {[
            { label: 'Total Bookings', value: bookings.length, color: 'var(--color-teal)' },
            { label: 'Revenue', value: formatCurrency(totalRevenue), color: 'var(--color-saffron)' },
            { label: 'Active Users', value: activeUsers, color: '#2980b9' },
            { label: 'Cancelled Trips', value: cancelled, color: '#c0392b' }
          ].map((stat, i) => (
            <div key={i} style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', borderLeft: `4px solid ${stat.color}` }}>
              <div style={{ color: 'var(--color-gray)', fontSize: '0.9rem', marginBottom: '8px' }}>{stat.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--color-dark)' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Add New Route */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-sm)', marginBottom: '48px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Add New Route</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Origin</label>
              <input type="text" placeholder="e.g. Mumbai" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Destination</label>
              <input type="text" placeholder="e.g. Pune" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Price (₹)</label>
              <input type="number" placeholder="2999" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Available Seats</label>
              <input type="number" placeholder="50" />
            </div>
            <button className="btn btn-secondary" style={{ padding: '14px', height: 'fit-content' }} onClick={() => showToast('Route added successfully!')}>
              Add Route
            </button>
          </div>
        </div>

        {/* All Bookings Table */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>All Bookings</h3>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Route & Date</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontWeight: '600', fontSize: '0.9rem' }}>{b.id}</td>
                    <td>{b.email}</td>
                    <td style={{ fontSize: '0.9rem' }}>
                      <div style={{ fontWeight: '500' }}>{b.origin} → {b.destination}</div>
                      <div style={{ color: 'var(--color-gray)' }}>{new Date(b.date).toLocaleDateString()}</div>
                    </td>
                    <td style={{ fontWeight: '600' }}>{formatCurrency(b.price)}</td>
                    <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {b.status === 'Pending' && (
                          <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleApprove(b.id)}>Approve</button>
                        )}
                        <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#c0392b', borderColor: '#c0392b' }} onClick={() => handleDelete(b.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: 'var(--color-gray)' }}>No bookings found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <main style={{ flex: 1 }}>
        {currentView === 'home' && <Home />}
        {currentView === 'login' && <Login />}
        {currentView === 'user' && user && <UserDashboard />}
        {currentView === 'admin' && isAdmin && <AdminDashboard />}
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: 'var(--color-teal-dark)', color: 'white', padding: '40px 5%', textAlign: 'center' }}>
        <Plane size={32} style={{ color: 'var(--color-saffron)', marginBottom: '16px' }} />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '16px' }}>Incredible India</h3>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} India Travel Booking. All rights reserved.</p>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type}`}>
            {toast.type === 'success' ? <CheckCircle size={20} color="#27ae60" /> : <XCircle size={20} color="#c0392b" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
