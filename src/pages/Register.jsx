import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOOD_GROUPS } from '../utils/api';
import { addRegisteredDonor, setUserRegistered } from '../utils/storage';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const showToast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    age: '',
    phone: '',
    email: '',
    city: '',
    bloodGroup: '',
    available: true,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleBloodGroupSelect(bg) {
    setForm(prev => ({ ...prev, bloodGroup: bg }));
  }

  function handleClear() {
    setForm({
      name: '',
      age: '',
      phone: '',
      email: '',
      city: '',
      bloodGroup: '',
      available: true,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { name, age, phone, email, city, bloodGroup, available } = form;
    const parsedAge = parseInt(age);

    // Validation
    if (!name.trim()) return showToast('Name is required', 'error');
    if (!parsedAge || parsedAge < 18 || parsedAge > 65)
      return showToast('Age must be between 18 and 65', 'error');
    if (!phone.trim()) return showToast('Phone number is required', 'error');
    if (!city.trim()) return showToast('City / location is required', 'error');
    if (!bloodGroup) return showToast('Please select your blood group', 'error');

    const newDonor = {
      id: `local-${Date.now()}`,
      name: name.trim(),
      age: parsedAge,
      phone: phone.trim(),
      email: email.trim() || '—',
      city: city.trim(),
      bloodGroup,
      available,
      photo: null,
      donations: 0,
      lastDonated: '—',
      source: 'registered',
      isFav: false,
    };

    addRegisteredDonor(newDonor);
    setUserRegistered();
    showToast(`${name.trim()} registered successfully!`, 'success');
    handleClear();
    navigate('/');
  }

  return (
    <section className="page-section" id="section-register">
      <div className="form-card">
        <h2>Register as Donor</h2>
        <p>Join our network and help save lives. Your details will be securely stored locally.</p>

        <form id="register-form" noValidate onSubmit={handleSubmit}>

          <div className="form-grid-2">
            <div className="form-field">
              <label htmlFor="r-name">
                Full Name <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <input
                type="text"
                id="r-name"
                name="name"
                placeholder="e.g. Rahul Sharma"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="r-age">
                Age <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <input
                type="number"
                id="r-age"
                name="age"
                placeholder="18 – 65"
                min="18"
                max="65"
                required
                value={form.age}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label htmlFor="r-phone">
                Phone Number <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <input
                type="tel"
                id="r-phone"
                name="phone"
                placeholder="+91 XXXXX XXXXX"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="r-email">Email Address</label>
              <input
                type="email"
                id="r-email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid-1">
            <div className="form-field">
              <label htmlFor="r-city">
                City / Location <span style={{ color: 'var(--red)' }}>*</span>
              </label>
              <input
                type="text"
                id="r-city"
                name="city"
                placeholder="e.g. Sonipat, Haryana"
                required
                value={form.city}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Blood Group Selector */}
          <div className="form-field" style={{ marginBottom: '1rem' }}>
            <label>
              Blood Group <span style={{ color: 'var(--red)' }}>*</span>
            </label>
            <div className="bg-selector-grid" id="bg-selector" style={{ marginTop: '8px' }}>
              {BLOOD_GROUPS.map(bg => {
                const bgId = `bg-${bg.replace('+', 'p').replace('-', 'm')}`;
                return (
                  <div key={bg}>
                    <input
                      type="radio"
                      name="bloodGroup"
                      id={bgId}
                      value={bg}
                      className="bg-option"
                      checked={form.bloodGroup === bg}
                      onChange={() => handleBloodGroupSelect(bg)}
                    />
                    <label htmlFor={bgId} className="bg-label">
                      {bg}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Available checkbox */}
          <div className="checkbox-row">
            <input
              type="checkbox"
              id="r-available"
              name="available"
              checked={form.available}
              onChange={handleChange}
            />
            <label htmlFor="r-available">I am currently available to donate</label>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              ✅ Register as Donor
            </button>
            <button
              type="button"
              className="btn btn-outline"
              id="clear-form-btn"
              onClick={handleClear}
            >
              Clear Form
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}
