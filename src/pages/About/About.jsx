import React from 'react';
import './About.css';
import chef from '../../assets/chef.png';
const About = () => {
  return (
    <div className="about">
      <div className="about-content">
        <h1>About Thela Tales</h1>
        <p>
        <strong>Thela Tales</strong> , owned by Chirag Kashyap, is a vibrant street food venture bringing the authentic flavors of Maharashtra to Palampur. Specializing in the iconic Vada Pav, we blend traditional recipes with fresh, high-quality ingredients to deliver a burst of taste in every bite. Our mission is to serve happiness on wheels, offering a unique food experience right in the heart of the main market. Whether it’s the spicy chutneys, soft pav, or crispy vada, every element is crafted with love and care. At Thela Tales, we believe good food tells a story—and ours is just getting started!
        </p>
        <p>
        Located in Main Market, Palampur, Himachal Pradesh, Thela Tales is your go-to spot for authentic Maharashtrian street flavors and warm hospitality.
        </p>
      </div>

      <div className="team">
        <h2>Meet Our Team</h2>
        <div className="team-members">
          <div className="team-member">
            <img src={chef} alt="Chef 1" />
            <h3>Chirag Kashyap</h3>
            <p>Owner & Chef</p>
          </div>
          <div className="team-member">
            <img src={chef} alt="Chef 2" />
            <h3>Vaishali Kapoor</h3>
            <p>Digital Marketing Speciallist</p>
          </div>
          <div className="team-member">
            <img src={chef} alt="Chef 3" />
            <h3>Vishal Choudhary</h3>
            <p>Management Handler</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;