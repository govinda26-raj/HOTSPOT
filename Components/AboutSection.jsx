import React from 'react';
import './AboutSection.css';

import tableOfJoy from '../assets/images/table-of-joy.png';
import chefTouch from '../assets/images/chef-touch.png';
import foodTech from '../assets/images/food-tech.png';
import topPicks from '../assets/images/top-picks.png';
import flavorLocal from '../assets/images/flavorlocal.jpg';
import burger from '../assets/images/burger.jpg';

const imageThemes = [
  {
    src: foodTech,
    alt: 'Food + Tech',
    title: '📱 FoodTech',
    description: 'A cozy table scene with someone browsing a food app, warm lighting and a steaming dish nearby.',
  },
  {
    src: topPicks,
    alt: 'Top Picks Collage',
    title: '🌟 Top Picks',
    description: 'A grid of comfort dishes like burgers, noodles, and cake — each styled with love and garnishes.',
  },
  {
    src: flavorLocal,
    alt: 'Local Flavor',
    title: '🍲 FlavorLocal',
    description: 'Street-side stalls or homely cafés with vibrant dishes and community warmth in every frame.',
  },
  {
    src: chefTouch,
    alt: 'Chef’s Touch',
    title: '🧑‍🍳 ChefTouch',
    description: 'A chef plating pasta or tossing salad with flair — steam rising, textures glowing.',
  },
  {
    src: tableOfJoy,
    alt: 'Table of Joy',
    title: '🍽️ Table of Joy',
    description: 'Overhead shot of a shared meal — mac and cheese, rolls, salad — with smiles and clinking forks.',
  },
  {
    src: burger,
    alt: 'All I Want - Burger',
    title: '🍔 All I Want',
    description: 'A juicy burger on a rustic plate, golden fries on the side, napkin folded, ready to dive in.',
  },
];

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-intro">
        <h2>Welcome to Hotspot – Where Every Bite Tells a Story</h2>
        <p>
          At Hotspot, food is more than just taste—it's a celebration of togetherness.
          From crispy rolls to creamy pasta, every dish is handpicked to bring joy to your table.
        </p>
        <p>
          Whether you're craving comfort food or exploring new flavors, we’ve got something sizzling for everyone.
          Pull up a chair, share a smile, and let your taste buds travel. Because here, food isn’t just served—it’s experienced.
        </p>
      </div>

      <div className="about-practical">
        <h3>Hotspot – Delicious Food at Your Fingertips</h3>
        <p>
          We make food discovery easy and exciting. Browse our curated menu, explore top dishes near you,
          and order with just a few clicks.
        </p>
        <p>
          From veg burgers to chocolate cake, we bring the best bites straight to your screen.
          Whether you're dining in or ordering out, Hotspot is your go-to place for fresh flavors, fast service, and foodie happiness.
        </p>
      </div>

      <div className="about-gallery">
        <h3>Visual Vibe of Hotspot</h3>
        <div className="gallery-grid">
          {imageThemes.map((item, index) => (
            <div key={index} className="gallery-card">
              <img src={item.src} alt={item.alt} />
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
