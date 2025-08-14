import React from 'react';
import './Menu.css';

const Menu = () => {
  const menuItems = [
    { name: 'Vada Pav', price: '₹30', description: 'Our Vada Pav is a burst of flavors — soft pav hugging a golden-fried potato vada, layered with spicy garlic chutney, tangy tamarind sauce, and fresh green chutney. Topped with fried green chili for that extra kick, every bite is crispy, spicy, tangy, and absolutely unforgettable!' },
    { name: 'Sandwich', price: '₹30', description: 'Comming soon...' },
    { name: 'Want Order Online', price: '₹ According to Your 📍', description: 'Temporary Closed...' },
  ];

  return (
    <div className="menu">
      <h1>Our Menu</h1>
      <div className="menu-list">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            <h2>{item.name} - <span>{item.price}</span></h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;