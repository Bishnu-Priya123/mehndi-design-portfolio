import React from 'react';

export default function Footer({ setCurrentPage }) {
    return (
        <footer class="main-footer">
            <div class="footer-grid">
                <div class="footer-col">
                    <h3 style={{ color: 'var(--secondary-color)' }}>Mehndi Magic</h3>
                    <p>Professional, certified doorstep henna application services across India. Committed to cultural authenticity and skin safety using organic products.</p>
                </div>
                <div class="footer-col">
                    <h3>Quick Links</h3>
                    <ul class="footer-links">
                        <li><button onClick={() => setCurrentPage('home')}>Home</button></li>
                        <li><button onClick={() => setCurrentPage('gallery')}>Design Gallery</button></li>
                        <li><button onClick={() => setCurrentPage('booking')}>Book Ceremony</button></li>
                        <li><button onClick={() => setCurrentPage('shop')}>Henna Shop</button></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Our Collections</h3>
                    <ul class="footer-links">
                        <li><button onClick={() => setCurrentPage('gallery')}>Bridal Special</button></li>
                        <li><button onClick={() => setCurrentPage('gallery')}>Arabic Modern</button></li>
                        <li><button onClick={() => setCurrentPage('gallery')}>Rajasthani Traditional</button></li>
                        <li><button onClick={() => setCurrentPage('shop')}>Practice Booklets</button></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Contact Support</h3>
                    <p><i class="fa fa-envelope" style={{ color: 'var(--secondary-color)' }}></i> ankitagouda714@gmail.com</p>
                    <p style={{ marginTop: '10px' }}><i class="fa fa-phone" style={{ color: 'var(--secondary-color)' }}></i> (+91) 7077011201</p>
                    <p><i class="fa fa-phone" style={{ color: 'var(--secondary-color)' }}></i> (+91) 7848008707</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Mehndi Magic. All rights reserved. Developed for authentic bridal experiences.</p>
            </div>
        </footer>
    );
}
