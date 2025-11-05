import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './UserFlow.css';

function FlowStep({ number, title, description, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div 
      ref={ref}
      className="flow-step"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      <div className="flow-number">{number}</div>
      <div className="flow-content">
        <h3 className="flow-title">{title}</h3>
        <p className="flow-description">{description}</p>
      </div>
    </motion.div>
  );
}

export default function UserFlow() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="user-flow" ref={sectionRef}>
      <motion.div 
        className="user-flow-content"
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
          How It Works
        </motion.h2>

        <div className="flow-steps">
          <FlowStep 
            number="01"
            title="Onboarding"
            description="Open the app, grant HealthKit access, connect your Apple Watch, and invite your partner with a unique code."
            delay={0.2}
          />
          <FlowStep 
            number="02"
            title="Connection"
            description="Your partner accepts the invite, and both of you see your names and heartbeats connected in a private, secure space."
            delay={0.3}
          />
          <FlowStep 
            number="03"
            title="Sync View"
            description="Watch heart icons animate in rhythm with each person's real heart rate. A visual indicator shows your 'in sync' moments."
            delay={0.4}
          />
          <FlowStep 
            number="04"
            title="History"
            description="Browse your timeline of emotional beats — calm moments, excitement, and sync — based on your shared heart rate history."
            delay={0.5}
          />
        </div>

        <motion.div 
          className="flow-tagline"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <p>Your relationship breathes.</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

