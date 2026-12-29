import React, { useState, useEffect } from 'react';

const ceremonyMedia = {
    bridal: {
        video: 'bridal_Mehndi.mp4',
        images: [
            // 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=300&q=80',
            // 'https://images.unsplash.com/photo-1598228723793-52759bba2457?auto=format&fit=crop&w=300&q=80',
            // 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=300&q=80'
        ]
    },
    engagement: {
        video: 'Engagement.mp4',
        images: [
            // 'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=300&q=80',
            // 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=300&q=80'
        ]
    },
    baby_shower: {
        video: 'BabyShower.mp4',
        images: [
            // 'https://images.unsplash.com/photo-1598228723793-52759bba2457?auto=format&fit=crop&w=300&q=80',
            // 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=300&q=80'
        ]
    },
    festival: {
        video: 'Festive.mp4',
        images: [
            // 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=300&q=80',
            // 'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=300&q=80'
        ]
    }
};

export default function Booking({ user, selectedDesign, setSelectedDesign, onSubmitSuccess, ceremonyFilter }) {
    const [ceremony, setCeremony] = useState(ceremonyFilter || 'bridal');
    const [viewerType, setViewerType] = useState('video'); // 'video' or 'image'
    const [viewerSrc, setViewerSrc] = useState('');
    const [activeThumb, setActiveThumb] = useState(0); // 0 = video, 1+ = images

    // Form inputs
    const [name, setName] = useState(user ? user.name : '');
    const [contact, setContact] = useState('');
    const [address, setAddress] = useState('');
    const [bookingDate, setBookingDate] = useState('');

    // Error states
    const [errors, setErrors] = useState({});

    // Min date restriction (tomorrow)
    const [minDate, setMinDate] = useState('');

    useEffect(() => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        setMinDate(`${yyyy}-${mm}-${dd}`);
        setBookingDate(`${yyyy}-${mm}-${dd}`);
    }, []);

    useEffect(() => {
        if (ceremonyFilter) {
            setCeremony(ceremonyFilter);
        }
    }, [ceremonyFilter]);

    useEffect(() => {
        // Reset viewer back to video when ceremony changes
        const activeMedia = ceremonyMedia[ceremony];
        setViewerType('video');
        setViewerSrc(activeMedia.video);
        setActiveThumb(0);
    }, [ceremony]);

    const handleThumbClick = (index, type, src) => {
        setActiveThumb(index);
        setViewerType(type);
        setViewerSrc(src);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = 'Full name is required.';
        }
        if (!contact.trim() || !/^[6-9]\d{9}$/.test(contact)) {
            newErrors.contact = 'Please enter a valid 10-digit Indian mobile number.';
        }
        if (!address.trim() || address.trim().length < 15) {
            newErrors.address = 'Please enter a complete address (minimum 15 characters).';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        onSubmitSuccess();
        setName(user ? user.name : '');
        setContact('');
        setAddress('');
    };

    const activeMedia = ceremonyMedia[ceremony];

    return (
        <div class="booking-grid">
            {/* Left: Video & Slide Showcase */}
            <section class="ceremony-portfolio">
                <h2 style={{ fontSize: '1.8rem', marginBottom: '15px', color: 'var(--text-dark)' }}>Ceremony Portfolio & Videos</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '25px' }}>
                    Select your ceremony type to preview our actual application videos and high-definition design photos.
                </p>

                <div class="ceremony-select-box">
                    <label for="booking-ceremony-select" style={{ fontWeight: 600, display: 'block', marginBottom: '8px' }}>Select Ceremony Type:</label>
                    <select 
                        id="booking-ceremony-select" 
                        class="form-group select"
                        value={ceremony}
                        onChange={(e) => setCeremony(e.target.value)}
                    >
                        <option value="bridal">Bridal Mehndi (Full Hands)</option>
                        <option value="engagement">Engagement Special (Half-length Art)</option>
                        <option value="baby_shower">Baby Shower / Godh Bharai</option>
                        <option value="festival">Festive Pujas (Karwa Chauth/Eid)</option>
                    </select>
                </div>

                <div class="ceremony-media-showcase">
                    <div class="media-viewer" id="main-media-content">
                        {viewerType === 'video' ? (
                            <video key={viewerSrc} controls style={{ width: '100%', display: 'block' }} autoPlay muted loop>
                                <source src={viewerSrc} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            <img src={viewerSrc} alt="Mehndi design detail" style={{ width: '100%', display: 'block' }} />
                        )}
                    </div>
                    
                    <div class="media-thumbnails">
                        <div 
                            class={`thumbnail-card ${activeThumb === 0 ? 'active' : ''}`}
                            onClick={() => handleThumbClick(0, 'video', activeMedia.video)}
                        >
                            <div style={{ background: '#222', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '0.75rem', fontWeight: 600 }}>
                                <i class="fa fa-play-circle"></i> Video
                            </div>
                        </div>
                        {activeMedia.images.map((imgUrl, idx) => (
                            <div 
                                class={`thumbnail-card ${activeThumb === idx + 1 ? 'active' : ''}`}
                                key={idx}
                                onClick={() => handleThumbClick(idx + 1, 'image', imgUrl)}
                            >
                                <img src={imgUrl} alt="Thumbnail" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Right: Booking request form */}
            <section class="booking-form-wrapper">
                <h2 style={{ fontSize: '1.8rem', marginBottom: '15px', color: 'var(--text-dark)' }}>Artist Booking Request</h2>
                
                <div class="cash-only-badge">
                    <i class="fa fa-info-circle" style={{ fontSize: '1.2rem' }}></i>
                    <div>
                        <strong>Strict Payment Policy:</strong> Cash payment only on delivery of services. Online wallets or UPI transfers are not supported.
                    </div>
                </div>

                {selectedDesign && (
                    <div style={{ padding: '12px 15px', background: 'rgba(212, 175, 55, 0.08)', borderLeft: '4px solid var(--secondary-color)', borderRadius: '4px', marginBottom: '20px', fontSize: '0.9rem' }}>
                        <div><i class="fa fa-bookmark"></i> Selected Design: <strong style={{ color: 'var(--primary-color)' }}>{selectedDesign.title}</strong></div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>Estimated cost: <strong>₹{selectedDesign.price.toLocaleString('en-IN')}</strong></span>
                            <button onClick={() => setSelectedDesign(null)} style={{ background: 'none', border: 'none', color: '#d9534f', cursor: 'pointer', textDecoration: 'underline' }}>Change</button>
                        </div>
                    </div>
                )}

                <form onSubmit={handleFormSubmit}>
                    <div class="form-group">
                        <label>Your Full Name:</label>
                        <input 
                            type="text" 
                            placeholder="Enter your full name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required 
                        />
                        {errors.name && <div class="form-error">{errors.name}</div>}
                    </div>

                    <div class="form-group">
                        <label>Contact Phone Number (10 digit):</label>
                        <input 
                            type="tel" 
                            placeholder="e.g. 9876543210" 
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            pattern="[6-9]\d{9}" 
                            required 
                        />
                        {errors.contact && <div class="form-error">{errors.contact}</div>}
                    </div>

                    <div class="form-group">
                        <label>Application Site Address:</label>
                        <textarea 
                            rows="4" 
                            placeholder="Enter complete home or venue address including Landmark & City" 
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                        ></textarea>
                        {errors.address && <div class="form-error">{errors.address}</div>}
                    </div>

                    <div class="form-group">
                        <label>Preferred Booking Date:</label>
                        <input 
                            type="date" 
                            min={minDate}
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            required 
                        />
                    </div>

                    <button type="submit" class="btn btn-primary btn-submit" style={{ width: '100%', marginTop: '15px' }}>Submit Booking Request</button>
                </form>
            </section>
        </div>
    );
}
