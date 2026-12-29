import React from 'react';

export default function Header({ currentPage, setCurrentPage, user, handleLogout, cartCount, setCartOpen }) {
    return (
        <>
            {/* Top Contact Bar */}
            <div class="top-contact-bar">
                <div class="top-contact-info">
                    <span><i class="fa fa-envelope"></i> <a href="mailto:support@mehndiwalaa.com">ankitagouda714@gmail.com</a></span>
                    <span><i class="fa fa-phone"></i> <a href="tel:+917077011201">(+91) 7077011201</a></span>
                    <span><i class="fa fa-phone"></i> <a href="tel:+917848008707">(+91) 7848008707</a></span>
                </div>
                <div>
                    <span><i class="fa fa-check-circle"></i> 100% Secure Client-Side Data</span>
                </div>
            </div>

            {/* Announcement Marquee Bar */}
            <div class="announcement-marquee">
                <div class="marquee-content">
                    <span>🌿 100% Organic Herbal Mehndi Used (Protects Your Skin)</span>
                    <span>🏠 Doorstep Home Service All Over India</span>
                    <span>🎨 Certified Professional Mehndi Artists in Your City</span>
                    <span>✨ Pure Natural Dark Stains Guaranteed</span>
                </div>
            </div>

            {/* Main Header */}
            <header class="main-header">
                <nav class="navbar">
                    <div class="logo">
                        <button onClick={() => setCurrentPage('home')} style={{background:'none', border:'none', cursor:'pointer'}}>
                            <h1>Mehndi <span>Magic</span></h1>
                        </button>
                    </div>
                    <ul class="nav-links">
                        <li>
                            <button 
                                class={currentPage === 'home' ? 'active' : ''} 
                                onClick={() => setCurrentPage('home')}
                            >
                                Home
                            </button>
                        </li>
                        <li>
                            <button 
                                class={currentPage === 'gallery' ? 'active' : ''} 
                                onClick={() => setCurrentPage('gallery')}
                            >
                                Gallery
                            </button>
                        </li>
                        <li>
                            <button 
                                class={currentPage === 'booking' ? 'active' : ''} 
                                onClick={() => setCurrentPage('booking')}
                            >
                                Book Now
                            </button>
                        </li>
                        <li>
                            <button 
                                class={currentPage === 'shop' ? 'active' : ''} 
                                onClick={() => setCurrentPage('shop')}
                            >
                                Shop
                            </button>
                        </li>
                    </ul>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        {/* Shopping Basket Toggle Button */}
                        <button class="cart-nav-btn" onClick={() => setCartOpen(true)}>
                            <i class="fa fa-shopping-basket"></i>
                            <span class="cart-badge">{cartCount}</span>
                        </button>

                        {/* User Account / Navigation Button */}
                        <div id="navbar-auth-section">
                            {user ? (
                                <div class="nav-user-info">
                                    <span>Welcome, <span class="username">{user.name}</span></span>
                                    <button class="logout-btn" onClick={handleLogout}>Logout</button>
                                </div>
                            ) : (
                                <button class="auth-nav-btn" onClick={() => setCurrentPage('auth')}>Login / Register</button>
                            )}
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
}
