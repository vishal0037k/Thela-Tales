import React, { useEffect } from 'react';
import './Home.css';

const Home = () => {
  useEffect(() => {
    const headingElement = document.querySelector('.hero-content h1');
    const headingText = "Thela Tales – Best Vada Pav in Palampur!";
    let i = 0;

    const typingEffect = setInterval(() => {
      if (i < headingText.length) {
        headingElement.textContent += headingText[i]; 
        i++;
      } else {
        clearInterval(typingEffect); 
      }
    }, 100);

    
    return () => clearInterval(typingEffect);
  }, []);
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1></h1> 
          <h2 className='small-screen'>Thela Tales – Best Vada Pav in Palampur!</h2>
          <p>From The Streets of Mumbai to the Heart of Palampur.</p>
          <p>Located in Main Market, Palampur, Thela Tales by Chirag Kashyap serves authentic Maharashtrian Vada Pav packed with flavor. Enjoy crispy potato patties in soft pav, layered with spicy garlic chutney, tangy sauces, and a perfect hint of masala. A must-try street food for spice lovers and snack enthusiasts!
</p>
<p>📍 Location: Main Market, Palampur</p>

<div className="three-btns">
 <a href="https://www.instagram.com/thelatales_37?igsh=MW0waGdrYXdvazhwdg==" target='_blank' className="cta-button">
            Follow Us On Instagram
          </a>
           <a href="https://www.facebook.com/profile.php?id=61578874785803" target='_blank' className="cta-button">
            Follow Us On Facebook
          </a>
           <a href="https://www.youtube.com/@thelatales_37" target='_blank' className="cta-button">
            Follow Us On YouTube
          </a>
</div>
         


        </div>
      </div>
    </div>
  );
};

export default Home;
