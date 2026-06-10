import React, { useState, useEffect } from 'react';

const CATEGORIES = ['Electronics','Wallet & Cards','Keys','Clothing','Jewelry','Bags','Documents','Pets','Toys','Other'];

const blank = {
  type:'lost', title:'', description:'', category:'', date:'', reward:'',
  location:{ area:'', city:'', landmark:'' },
  contactName:'', contactEmail:'', contactPhone:'', imageUrl:'',
};

const ItemForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [form, setForm]   = useState(blank);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        type:         initialData.type        || 'lost',
        title:        initialData.title       || '',
        description:  initialData.description || '',
        category:     initialData.category    || '',
        date:         initialData.date ? initialData.date.substring(0,10) : '',
        reward:       initialData.reward      || '',
        location: {
          area:     initialData.location?.area     || '',
          city:     initialData.location?.city     || '',
          landmark: initialData.location?.landmark || '',
        },
        contactName:  initialData.contactName  || '',
        contactEmail: initialData.contactEmail || '',
        contactPhone: initialData.contactPhone || '',
        imageUrl:     initialData.imageUrl     || '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const e = {};
    if (!form.title.trim())          e.title             = 'Title is required';
    if (!form.description.trim())    e.description       = 'Description is required';
    if (!form.category)              e.category          = 'Select a category';
    if (!form.date)                  e.date              = 'Date is required';
    if (!form.location.area.trim())  e['location.area']  = 'Area is required';
    if (!form.location.city.trim())  e['location.city']  = 'City is required';
    if (!form.contactName.trim())    e.contactName       = 'Name is required';
    if (!form.contactEmail.trim())   e.contactEmail      = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.contactEmail)) e.contactEmail = 'Enter a valid email';
    if (!form.contactPhone.trim())   e.contactPhone      = 'Phone is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setForm(p => ({ ...p, location: { ...p.location, [field]: value } }));
    } else {
      setForm(p => ({ ...p, [name]: value }));
    }
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  const today = new Date().toISOString().substring(0, 10);

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Type Toggle */}
      <div className="form-group">
        <label className="form-label">Report Type *</label>
        <div className="type-toggle">
          <button type="button"
            className={`type-btn lost ${form.type === 'lost' ? 'active' : ''}`}
            onClick={() => setForm(p => ({ ...p, type:'lost' }))}>
            🔴 I Lost Something
          </button>
          <button type="button"
            className={`type-btn found ${form.type === 'found' ? 'active' : ''}`}
            onClick={() => setForm(p => ({ ...p, type:'found' }))}>
            🟢 I Found Something
          </button>
        </div>
      </div>

      {/* Title + Category */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Item Title *</label>
          <input name="title" value={form.title} onChange={handleChange}
            className={`form-control ${errors.title ? 'error' : ''}`}
            placeholder="e.g., Black Samsung Galaxy S23" />
          {errors.title && <p className="form-error">{errors.title}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select name="category" value={form.category} onChange={handleChange}
            className={`form-control ${errors.category ? 'error' : ''}`}>
            <option value="">Select a category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="form-error">{errors.category}</p>}
        </div>
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label">Description *</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={4}
          className={`form-control ${errors.description ? 'error' : ''}`}
          placeholder="Describe the item in detail — color, brand, unique marks, serial number..." />
        {errors.description && <p className="form-error">{errors.description}</p>}
      </div>

      {/* Location */}
      <div className="form-section-title">📍 Location Details</div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Area / Neighborhood *</label>
          <input name="location.area" value={form.location.area} onChange={handleChange}
            className={`form-control ${errors['location.area'] ? 'error' : ''}`}
            placeholder="e.g., Saddar, Gulshan, DHA" />
          {errors['location.area'] && <p className="form-error">{errors['location.area']}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">City *</label>
          <input name="location.city" value={form.location.city} onChange={handleChange}
            className={`form-control ${errors['location.city'] ? 'error' : ''}`}
            placeholder="e.g., Karachi, Lahore, Islamabad" />
          {errors['location.city'] && <p className="form-error">{errors['location.city']}</p>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Landmark <span style={{color:'var(--text-light)',fontWeight:400}}>(optional)</span></label>
          <input name="location.landmark" value={form.location.landmark} onChange={handleChange}
            className="form-control" placeholder="e.g., Near City Hospital" />
        </div>
        <div className="form-group">
          <label className="form-label">Date {form.type === 'lost' ? 'Lost' : 'Found'} *</label>
          <input type="date" name="date" value={form.date} onChange={handleChange}
            className={`form-control ${errors.date ? 'error' : ''}`} max={today} />
          {errors.date && <p className="form-error">{errors.date}</p>}
        </div>
      </div>

      {/* Contact */}
      <div className="form-section-title">📞 Contact Information</div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Your Name *</label>
          <input name="contactName" value={form.contactName} onChange={handleChange}
            className={`form-control ${errors.contactName ? 'error' : ''}`}
            placeholder="Full name" />
          {errors.contactName && <p className="form-error">{errors.contactName}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange}
            className={`form-control ${errors.contactEmail ? 'error' : ''}`}
            placeholder="your@email.com" />
          {errors.contactEmail && <p className="form-error">{errors.contactEmail}</p>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Phone Number *</label>
          <input name="contactPhone" value={form.contactPhone} onChange={handleChange}
            className={`form-control ${errors.contactPhone ? 'error' : ''}`}
            placeholder="+92 300 1234567" />
          {errors.contactPhone && <p className="form-error">{errors.contactPhone}</p>}
        </div>
        {form.type === 'lost' && (
          <div className="form-group">
            <label className="form-label">Reward Offered <span style={{color:'var(--text-light)',fontWeight:400}}>(optional)</span></label>
            <input name="reward" value={form.reward} onChange={handleChange}
              className="form-control" placeholder="e.g., PKR 5,000 reward" />
          </div>
        )}
      </div>

      {/* Image */}
      <div className="form-section-title">🖼️ Optional Details</div>
      <div className="form-group">
        <label className="form-label">Image URL <span style={{color:'var(--text-light)',fontWeight:400}}>(optional)</span></label>
        <input name="imageUrl" value={form.imageUrl} onChange={handleChange}
          className="form-control" placeholder="https://example.com/photo.jpg" />
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? '⏳ Submitting...' : (initialData ? '✏️ Update Report' : '📋 Submit Report')}
        </button>
      </div>
    </form>
  );
};

export default ItemForm;
