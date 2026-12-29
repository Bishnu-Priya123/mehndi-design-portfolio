import React, { useState } from 'react';

const designs = [
    {
        id: 'des1',
        title: 'Royal Rajasthani Bridal',
        artist: 'Bishnupriya Nayak',
        price: 5500,
        category: 'rajasthani',
        img: 'https://tse1.explicit.bing.net/th/id/OIP._9fjQsmhEEG83pFxnjw5jQHaI4?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
        id: 'des2',
        title: 'Arabic Minimalist Vine',
        artist: 'Ankita Gouda',
        price: 1800,
        category: 'arabic',
        img: 'https://tse1.explicit.bing.net/th/id/OIP.frMqKzsSH7VglqYxSCcBVwHaI4?w=500&h=600&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
        id: 'des3',
        title: 'Floral Indo-Western Wrist',
        artist: 'Taniska Patnaik',
        price: 2200,
        category: 'indo-western',
        img: '.jpeg'
    },
    {
        id: 'des4',
        title: 'Elegant Wedding Mandala',
        artist: 'Priya Das',
        price: 3000,
        category: 'bridal',
        img: 'https://cdn0.weddingwire.in/article/4481/original/1920/jpeg/121844-stained-pinterest.jpeg'
    },
    {
        id: 'des5',
        title: 'Classic Karwa Chauth Special',
        artist: 'Rajesh Kumar',
        price: 1200,
        category: 'rajasthani',
        img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-H7grwfpLphafA430Xvpry-3bo6zSntcP4bgUXWaIdu3gRVx8rlm3ZsWf9sFyVZpe430fV3sz0J5HwBIA5QOkLWDG-x5P31Mnka5TPdhlXE2wrC2GahjeQMggDn6vNxc1yjUlWQ8s3nUFlu6O3-o3ZQkaT1cIZiYGk0dbAo8nZt-1LVXjoeQrzDlOv3Sk/w650-h714/3046fbda83eb54ed929cec2e2bfd1b41.jpg'
    },
    {
        id: 'des6',
        title: 'Heavy Bridal Leg Henna',
        artist: 'Meera Patel',
        price: 4500,
        category: 'bridal',
        img: 'https://happylagan.in/wp-content/uploads/2024/06/Full-Leg-Mehndi-Design-768x960.jpg'
    }
];

export default function Gallery({ user, setCurrentPage, setSelectedDesign }) {
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [priceFilter, setPriceFilter] = useState('all');

    const handleBookDesign = (design) => {
        if (!user) {
            alert('Please login or register to book your Mehndi ceremony.');
            setCurrentPage('auth');
            return;
        }
        setSelectedDesign(design);
        setCurrentPage('booking');
    };

    const filteredDesigns = designs.filter(item => {
        const matchesCategory = (categoryFilter === 'all' || item.category === categoryFilter);
        
        let matchesPrice = true;
        if (priceFilter === 'under-2000') {
            matchesPrice = item.price < 2000;
        } else if (priceFilter === '2000-4000') {
            matchesPrice = item.price >= 2000 && item.price <= 4000;
        } else if (priceFilter === 'above-4000') {
            matchesPrice = item.price > 4000;
        }

        return matchesCategory && matchesPrice;
    });

    return (
        <div>
            <section class="section" style={{ paddingBottom: '20px' }}>
                <div class="section-header" style={{ marginBottom: '30px' }}>
                    <h2 class="section-title">Design Showcase</h2>
                    <p class="section-desc">Browse through our handpicked designs, complete with prices and certified artist names. Book directly or browse as a guest.</p>
                </div>
            </section>

            <div class="section" style={{ paddingTop: 0, minHeight: '60vh' }}>
                <div class="gallery-layout">
                    {/* Filters Sidebar */}
                    <aside class="gallery-filters">
                        <div class="filter-section">
                            <h4>Categories</h4>
                            <div class="filter-options">
                                {['all', 'bridal', 'arabic', 'rajasthani', 'indo-western'].map(cat => (
                                    <label class="filter-option" key={cat}>
                                        <input 
                                            type="radio" 
                                            name="category-filter" 
                                            value={cat} 
                                            checked={categoryFilter === cat}
                                            onChange={(e) => setCategoryFilter(e.target.value)} 
                                        /> 
                                        {cat === 'all' ? 'All Designs' : cat.charAt(0).toUpperCase() + cat.slice(1) + ' Style'}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div class="filter-section">
                            <h4>Price Range</h4>
                            <div class="filter-options">
                                <label class="filter-option">
                                    <input 
                                        type="radio" 
                                        name="price-filter" 
                                        value="all" 
                                        checked={priceFilter === 'all'} 
                                        onChange={(e) => setPriceFilter(e.target.value)} 
                                    /> 
                                    All Prices
                                </label>
                                <label class="filter-option">
                                    <input 
                                        type="radio" 
                                        name="price-filter" 
                                        value="under-2000" 
                                        checked={priceFilter === 'under-2000'} 
                                        onChange={(e) => setPriceFilter(e.target.value)} 
                                    /> 
                                    Under ₹2,000
                                </label>
                                <label class="filter-option">
                                    <input 
                                        type="radio" 
                                        name="price-filter" 
                                        value="2000-4000" 
                                        checked={priceFilter === '2000-4000'} 
                                        onChange={(e) => setPriceFilter(e.target.value)} 
                                    /> 
                                    ₹2,000 - ₹4,000
                                </label>
                                <label class="filter-option">
                                    <input 
                                        type="radio" 
                                        name="price-filter" 
                                        value="above-4000" 
                                        checked={priceFilter === 'above-4000'} 
                                        onChange={(e) => setPriceFilter(e.target.value)} 
                                    /> 
                                    Above ₹4,000
                                </label>
                            </div>
                        </div>
                    </aside>

                    {/* Gallery Cards Grid */}
                    <main class="gallery-grid">
                        {filteredDesigns.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', marginTop: '50px' }}>
                                No designs match your criteria.
                            </div>
                        ) : (
                            filteredDesigns.map(item => (
                                <div class="gallery-card" key={item.id}>
                                    <div class="gallery-img-wrapper">
                                        <img src={item.img} alt={item.title} />
                                        <span class="gallery-badge">{item.category}</span>
                                    </div>
                                    <div class="gallery-info">
                                        <h3>{item.title}</h3>
                                        <div class="artist-name"><i class="fa fa-paint-brush"></i> Artist: {item.artist}</div>
                                        <div class="gallery-price-row">
                                            <span class="gallery-price">₹{item.price.toLocaleString('en-IN')}</span>
                                            <button class="gallery-booking-btn" onClick={() => handleBookDesign(item)}>Book Design</button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
