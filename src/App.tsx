import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import './App.css';

interface BookingForm {
  fromCity: string;
  toCity: string;
  travelDate: string;
  passengers: string;
}

interface PopularRoute {
  id: number;
  from: string;
  to: string;
  price: string;
  duration: string;
  buses: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
}

const App: React.FC = () => {
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    fromCity: '',
    toCity: '',
    travelDate: '',
    passengers: '1'
  });

  const [animatedStats, setAnimatedStats] = useState({
    trips: 0,
    customers: 0,
    cities: 0,
    satisfaction: 0
  });

  const popularRoutes: PopularRoute[] = [
    { id: 1, from: 'Mumbai', to: 'Pune', price: '₹299', duration: '3 hours', buses: '50+' },
    { id: 2, from: 'Delhi', to: 'Jaipur', price: '₹399', duration: '5 hours', buses: '35+' },
    { id: 3, from: 'Bangalore', to: 'Chennai', price: '₹449', duration: '6 hours', buses: '40+' },
    { id: 4, from: 'Kolkata', to: 'Dhanbad', price: '₹249', duration: '4 hours', buses: '25+' }
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Business Traveler',
      rating: 5,
      comment: 'Excellent service! The booking process was smooth and the buses are always on time. Highly recommended!',
      image: 'https://picsum.photos/seed/user1/50/50'
    },
    {
      id: 2,
      name: 'Priya Patel',
      role: 'Student',
      rating: 5,
      comment: 'Great prices and comfortable buses. The real-time tracking feature is very helpful during travel.',
      image: 'https://picsum.photos/seed/user2/50/50'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      role: 'Tourist',
      rating: 4.5,
      comment: 'Customer support is amazing! They helped me reschedule my ticket when I had an emergency.',
      image: 'https://picsum.photos/seed/user3/50/50'
    }
  ];

  const swapCities = () => {
    setBookingForm(prev => ({
      ...prev,
      fromCity: prev.toCity,
      toCity: prev.fromCity
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingForm.fromCity && bookingForm.toCity && bookingForm.travelDate) {
      alert(`Searching for buses from ${bookingForm.fromCity} to ${bookingForm.toCity} on ${bookingForm.travelDate} for ${bookingForm.passengers} passengers...`);
    }
  };

  const handleRouteClick = (route: PopularRoute) => {
    setBookingForm(prev => ({
      ...prev,
      fromCity: route.from,
      toCity: route.to
    }));
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fa fa-star"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fa fa-star-half-alt"></i>);
    }

    return stars;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const animateValue = (start: number, end: number, duration: number, key: keyof typeof animatedStats) => {
        const startTime = Date.now();
        const endTime = startTime + duration;
        
        const animate = () => {
          const now = Date.now();
          const progress = Math.min((now - startTime) / duration, 1);
          const value = Math.floor(progress * (end - start) + start);
          
          setAnimatedStats(prev => ({
            ...prev,
            [key]: value
          }));
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        
        animate();
      };

      animateValue(0, 5000, 2000, 'trips');
      animateValue(0, 1000000, 2000, 'customers');
      animateValue(0, 500, 2000, 'cities');
      animateValue(0, 98, 2000, 'satisfaction');
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <i className="fa fa-bus me-2"></i>BusHub
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#routes">Routes</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#features">Features</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
              <li className="nav-item ms-3">
                <button className="btn btn-outline-light">
                  <i className="fa fa-user me-2"></i>Login
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">Travel Comfortably, Reach Safely</h1>
              <p className="lead mb-4">Book your bus tickets online with ease. Choose from thousands of routes and travel with confidence.</p>
              <div className="d-flex gap-3">
                <div className="text-white">
                  <i className="fa fa-check-circle me-2"></i>Secure Booking
                </div>
                <div className="text-white">
                  <i className="fa fa-check-circle me-2"></i>Best Prices
                </div>
                <div className="text-white">
                  <i className="fa fa-check-circle me-2"></i>24/7 Support
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img src="https://images.unsplash.com/photo-1544620344-c3b8b5bd86b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Bus Travel" className="img-fluid rounded-3 shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="container my-5">
        <div className="booking-card">
          <h3 className="text-center mb-4">Book Your Journey</h3>
          <form onSubmit={handleSearch}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">From</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Departure City"
                  name="fromCity"
                  value={bookingForm.fromCity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-1 d-flex align-items-end justify-content-center">
                <div className="exchange-icon" onClick={swapCities}>
                  <i className="fa fa-exchange-alt"></i>
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label">To</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Arrival City"
                  name="toCity"
                  value={bookingForm.toCity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="travelDate"
                  value={bookingForm.travelDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Passengers</label>
                <select
                  className="form-select"
                  name="passengers"
                  value={bookingForm.passengers}
                  onChange={handleInputChange}
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5+">5+ Passengers</option>
                </select>
              </div>
              <div className="col-md-1">
                <label className="form-label">&nbsp;</label>
                <button type="submit" className="btn btn-search w-100">
                  <i className="fa fa-search me-2"></i>Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="container my-5" id="routes">
        <h2 className="text-center mb-4">Popular Routes</h2>
        <div className="row">
          {popularRoutes.map(route => (
            <div className="col-md-6" key={route.id}>
              <div className="popular-route" onClick={() => handleRouteClick(route)}>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5>{route.from} → {route.to}</h5>
                    <p className="text-muted mb-0">Starting from {route.price}</p>
                  </div>
                  <div className="text-end">
                    <div className="text-muted small">{route.duration}</div>
                    <div className="text-primary fw-bold">{route.buses} buses</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container my-5" id="features">
        <h2 className="text-center mb-5">Why Choose BusHub?</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-shield-alt"></i>
              </div>
              <h4>Safe & Secure</h4>
              <p>Your transactions and personal information are protected with industry-standard security measures.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-clock"></i>
              </div>
              <h4>Real-time Tracking</h4>
              <p>Track your bus in real-time and get accurate arrival times with our advanced tracking system.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa fa-headset"></i>
              </div>
              <h4>24/7 Support</h4>
              <p>Our customer support team is available round the clock to assist you with any queries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">{animatedStats.trips.toLocaleString()}</div>
                <p>Daily Trips</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">{animatedStats.customers.toLocaleString()}</div>
                <p>Happy Customers</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">{animatedStats.cities.toLocaleString()}</div>
                <p>Cities Covered</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stat-item">
                <div className="stat-number">{animatedStats.satisfaction}%</div>
                <p>Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container my-5">
        <h2 className="text-center mb-5">What Our Customers Say</h2>
        <div className="row g-4">
          {testimonials.map(testimonial => (
            <div className="col-md-4" key={testimonial.id}>
              <div className="testimonial-card">
                <div className="rating">
                  {renderStars(testimonial.rating)}
                </div>
                <p>"{testimonial.comment}"</p>
                <div className="d-flex align-items-center">
                  <img src={testimonial.image} alt={testimonial.name} className="rounded-circle me-3" />
                  <div>
                    <h6 className="mb-0">{testimonial.name}</h6>
                    <small className="text-muted">{testimonial.role}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <h5 className="mb-3">
                <i className="fa fa-bus me-2"></i>BusHub
              </h5>
              <p>Your trusted partner for comfortable and affordable bus travel across India.</p>
              <div className="mt-3">
                <a href="#" className="text-white me-3"><i className="fa fa-facebook fa-lg"></i></a>
                <a href="#" className="text-white me-3"><i className="fa fa-twitter fa-lg"></i></a>
                <a href="#" className="text-white me-3"><i className="fa fa-instagram fa-lg"></i></a>
                <a href="#" className="text-white"><i className="fa fa-linkedin fa-lg"></i></a>
              </div>
            </div>
            <div className="col-md-2">
              <h6 className="mb-3">Quick Links</h6>
              <div className="footer-links">
                <div className="mb-2"><a href="#">About Us</a></div>
                <div className="mb-2"><a href="#">Services</a></div>
                <div className="mb-2"><a href="#">Routes</a></div>
                <div className="mb-2"><a href="#">Pricing</a></div>
              </div>
            </div>
            <div className="col-md-2">
              <h6 className="mb-3">Support</h6>
              <div className="footer-links">
                <div className="mb-2"><a href="#">Help Center</a></div>
                <div className="mb-2"><a href="#">Contact Us</a></div>
                <div className="mb-2"><a href="#">FAQs</a></div>
                <div className="mb-2"><a href="#">Terms & Conditions</a></div>
              </div>
            </div>
            <div className="col-md-4">
              <h6 className="mb-3">Download Our App</h6>
              <p>Book tickets on the go with our mobile app</p>
              <div className="d-flex gap-3">
                <button className="btn btn-outline-light">
                  <i className="fa fa-apple me-2"></i>App Store
                </button>
                <button className="btn btn-outline-light">
                  <i className="fa fa-google-play me-2"></i>Play Store
                </button>
              </div>
            </div>
          </div>
          <hr className="my-4" style={{ borderColor: '#4b5563' }} />
          <div className="text-center">
            <p className="mb-0">&copy; 2024 BusHub. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
