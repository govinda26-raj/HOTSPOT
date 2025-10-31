import React, { useState } from 'react';
import "../App.css";
import videoSrc from '../assets/videos/newVideo.mp4';
import burgerImg from '../assets/images/burger.jpg';

import chickenImg from '../assets/images/Chicken.jpg';
import chocolateImg from '../assets/images/Chocolate.jpg';
import NoodlesImg from '../assets/images/Noodles.jpg';
import sandwichImg from '../assets/images/Sandwich.jpg';

function HomePage() {
    const categories = ["Salad", "Rolls", "Dessert", "Sandwich", "Cake", "Pure Veg", "Pasta", "Noodles"];
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [dishes, setDishes] = useState([
        { id: 1, name: "Veg Burger", category: "Sandwich", image: burgerImg },
        // { id: 2, name: "Pasta Alfredo", category: "Pasta", image: alfredoImg },
        { id: 3, name: "Chicken Roll", category: "Rolls", image: chickenImg },
        { id: 4, name: "Chocolate Cake", category: "Cake", image: chocolateImg },
        { id: 5, name: "Noodles", category: "Noodles", image: NoodlesImg },
        { id: 6, name: "Sandwich", category: "Sandwich", image: sandwichImg },
    ]);



    const filteredDishes = selectedCategory
        ? dishes.filter(d => d.category === selectedCategory)
        : dishes;

    return (
        <div className="home-container">
            
            <div className="video-section bg-primary">
                <video autoPlay loop muted className="background-video">
                    <source src={videoSrc} type="video/mp4" />
                </video>
                <div className="overlay-text">
                    <strong><h1>Welcome to Hotspot</h1></strong>
                    <h3><p>Delicious food at your fingertips</p></h3>
                </div>
            </div>

            <section className="menu-section">
                <h2>Explore Our Menu</h2>
                <div className="menu-buttons">
                    {categories.map((item, index) => (
                        <button
                            key={index}
                            className="menu-btn"
                            onClick={() => setSelectedCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

               
            </section>

          
            <section className="dishes-section">
                <h2>{selectedCategory ? `${selectedCategory} Dishes` : "Top Dishes Near You"}</h2>
                <div className="dishes-grid">
                    {filteredDishes.map((dish) => (
                        <div key={dish.id} className="dish-card">
                            <img src={dish.image} alt={dish.name} />
                            <h3>{dish.name}</h3>
                            <div className="quantity-control">
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer">
                <p>© 2025 Hotspot | All Rights Reserved | Company</p>
            </footer>
        </div>
    );
}

export default HomePage;

