import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Features.css';

function FeatureCard({ title, description, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div 
      ref={ref}
      className="feature-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </motion.div>
  );
}

export default function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="features" ref={sectionRef}>
      <motion.div 
        className="features-content"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          It's not a dating app — it's a connection app.
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Transform biometric data into a symbol of closeness — showing when hearts speed up, 
          calm down, or sync at the same rhythm.
        </motion.p>

        <div className="features-grid">
          <FeatureCard 
            title="Real-time Heartbeat Sharing"
            description="Each user sees their partner's heart rate update in near-real time with minimal delay. The interface displays both heartbeats side by side, pulsing visually in rhythm."
            delay={0.3}
          />
          <FeatureCard 
            title="Sync History"
            description="A timeline or chart showing how often your hearts aligned or reacted to each other over time — turning data into a digital love story."
            delay={0.4}
          />
          <FeatureCard 
            title="Connection Rooms"
            description="Each pair connects through a unique invite code. Once connected, data is private to that pair only."
            delay={0.5}
          />
          <FeatureCard 
            title="Privacy & Simplicity"
            description="No social network, no public profiles. Just two connected hearts. Health data is securely stored and never shared beyond the private connection."
            delay={0.6}
          />
        </div>
      </motion.div>
    </section>
  );
}

