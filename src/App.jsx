import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Shop from './components/Shop';
import Auth from './components/Auth';

export default function App() {
    // Core Application States
    const [currentPage, setCurrentPage] = useState('home');
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [selectedDesign, setSelectedDesign] = useState(null);
    const [ceremonyFilter, setCeremonyFilter] = useState('bridal');
    const [successModal, setSuccessModal] = useState({ open: false, title: '', desc: '' });

    // Load initial data from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('mehndi_user');
        if (storedUser) setUser(JSON.parse(storedUser));

        const storedCart = localStorage.getItem('mehndi_cart');
        if (storedCart) setCart(JSON.parse(storedCart));
    }, []);

    // Save cart state changes to localStorage
    const saveCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem('mehndi_cart', JSON.stringify(newCart));
    };

    // Cart Handlers
    const handleAddToCart = (product) => {
        const existing = cart.find(item => item.productId === product.id);
        let newCart;
        if (existing) {
            newCart = cart.map(item => 
                item.productId === product.id 
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        } else {
            newCart = [...cart, { 
                productId: product.id, 
                name: product.title, 
                price: product.price, 
                img: product.img, 
                quantity: 1 
            }];
        }
        saveCart(newCart);
        setCartOpen(true);
    };

    const changeQty = (productId, delta) => {
        const newCart = cart.map(item => {
            if (item.productId === productId) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
        }).filter(Boolean);
        saveCart(newCart);
    };

    const removeCartItem = (productId) => {
        const newCart = cart.filter(item => item.productId !== productId);
        saveCart(newCart);
    };

    const handleCartCheckout = () => {
        setCartOpen(false);
        if (!user) {
            alert('Please log in to complete your checkout.');
            setCurrentPage('auth');
            return;
        }
        // Redirect to booking details to confirm delivery address
        setSelectedDesign({ title: 'Organic Henna Cart Order', price: cart.reduce((sum, i) => sum + i.price * i.quantity, 0) });
        setCurrentPage('booking');
    };

    // Auth Handlers
    const handleAuthSuccess = (userObj) => {
        setUser(userObj);
        setCurrentPage('booking');
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('mehndi_user');
        setCurrentPage('home');
    };

    const handleBookingSubmitSuccess = () => {
        setSuccessModal({
            open: true,
            title: 'Booking Request Successful',
            desc: 'Our team will contact you shortly to confirm your booking date and coordinate details. Please keep cash ready at your doorstep, as we do not accept digital payments.'
        });
        // Clear transaction-bound states
        saveCart([]);
        setSelectedDesign(null);
    };

    const closeSuccessModal = () => {
        setSuccessModal({ open: false, title: '', desc: '' });
        setCurrentPage('home');
    };

    // Navigation and Page redirection logic
    const renderActivePage = () => {
        switch (currentPage) {
            case 'home':
                return <Home setCurrentPage={setCurrentPage} setCeremonyFilter={setCeremonyFilter} />;
            case 'gallery':
                return <Gallery user={user} setCurrentPage={setCurrentPage} setSelectedDesign={setSelectedDesign} />;
            case 'booking':
                // Booking Guard
                if (!user) {
                    setTimeout(() => setCurrentPage('auth'), 100);
                    return null;
                }
                return (
                    <Booking 
                        user={user} 
                        selectedDesign={selectedDesign} 
                        setSelectedDesign={setSelectedDesign}
                        onSubmitSuccess={handleBookingSubmitSuccess}
                        ceremonyFilter={ceremonyFilter}
                    />
                );
            case 'shop':
                return <Shop handleAddToCart={handleAddToCart} />;
            case 'auth':
                return <Auth onAuthSuccess={handleAuthSuccess} />;
            default:
                return <Home setCurrentPage={setCurrentPage} setCeremonyFilter={setCeremonyFilter} />;
        }
    };

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div>
            {/* Header Navigation Section */}
            <Header 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                user={user} 
                handleLogout={handleLogout}
                cartCount={cartCount}
                setCartOpen={setCartOpen}
            />

            {/* Render Current Page Component */}
            {renderActivePage()}

            {/* Footer Section */}
            <Footer setCurrentPage={setCurrentPage} />

            {/* WhatsApp Floating support query bubble */}
            {/* <div class="floating-actions">
                <a href="https://wa.me/918630159154" target="_blank" rel="noreferrer" class="float-btn float-whatsapp" title="Chat on WhatsApp">
                    <i class="fa fa-whatsapp"></i>
                </a>
            </div> */}

            {/* Shopping Cart Sidebar Modal */}
            <div class={`cart-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)}></div>
            <div class={`cart-sidebar ${cartOpen ? 'open' : ''}`}>
                <div class="cart-header">
                    <h3>Your Shopping Basket</h3>
                    <button class="close-cart-btn" onClick={() => setCartOpen(false)}>&times;</button>
                </div>
                <div class="cart-items-list">
                    {cart.length === 0 ? (
                        <div class="cart-empty-message">Your shopping cart is empty.</div>
                    ) : (
                        cart.map(item => (
                            <div class="cart-item" key={item.productId}>
                                <img src={item.img} class="cart-item-img" alt={item.name} />
                                <div class="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <div class="cart-item-price">₹{item.price}</div>
                                    <div class="cart-item-qty">
                                        <button class="qty-btn" onClick={() => changeQty(item.productId, -1)}>-</button>
                                        <span class="qty-val">{item.quantity}</span>
                                        <button class="qty-btn" onClick={() => changeQty(item.productId, 1)}>+</button>
                                    </div>
                                </div>
                                <button class="remove-cart-item" onClick={() => removeCartItem(item.productId)}>
                                    <i class="fa fa-trash-o"></i>
                                </button>
                            </div>
                        ))
                    )}
                </div>
                <div class="cart-footer">
                    <div class="cart-total-row">
                        <span>Subtotal:</span>
                        <span class="cart-total-price">₹{cartSubtotal}</span>
                    </div>
                    <button 
                        class="btn btn-primary cart-checkout-btn" 
                        disabled={cart.length === 0}
                        onClick={handleCartCheckout}
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>

            {/* Success Booking confirmation Modal */}
            <div class={`cart-overlay ${successModal.open ? 'open' : ''}`} style={{ zIndex: 1060 }} onClick={closeSuccessModal}></div>
            <div class={`success-modal ${successModal.open ? 'open' : ''}`}>
                <div class="success-icon"><i class="fa fa-check"></i></div>
                <h3>{successModal.title}</h3>
                <p>{successModal.desc}</p>
                <button class="btn btn-primary" onClick={closeSuccessModal}>Go back to Home</button>
            </div>
        </div>
    );
}
