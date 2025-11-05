import { motion } from 'framer-motion';
import mockImage from '../assets/mock.webp';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="hero-title">Your heart beats — theirs answers.</h1>
          <motion.div 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <p>
              Hearts in Sync is an iOS app that lets two people stay emotionally connected 
              by sharing and visualizing each other's real-time heart rate data through the Apple Watch.
            </p>
          </motion.div>
          <motion.div
            className="cta-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <button className="cta-button">Coming Soon to App Store</button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <img src={mockImage} alt="Hearts in Sync App Preview" />
        </motion.div>
      </div>
    </section>
  );
}

