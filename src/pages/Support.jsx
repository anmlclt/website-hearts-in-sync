import { Link } from 'react-router-dom';
import { useState } from 'react';
import './StaticPage.css';
import './Support.css';

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <button 
        className="faq-question" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="faq-answer">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function Support() {
  return (
    <div className="static-page">
      <div className="static-content">
        <Link to="/" className="back-link">← Back to Home</Link>
        
        <h1>Support</h1>
        <p className="intro-text">
          We're here to help. Find answers to common questions below, or reach out to us directly.
        </p>

        <section className="contact-section">
          <h2>Contact Us</h2>
          <p>
            For support inquiries, please email us at:{' '}
            <a href="mailto:support@heartsinsync.app" className="email-link">
              support@heartsinsync.app
            </a>
          </p>
          <p className="response-time">
            We typically respond within 24-48 hours.
          </p>
        </section>

        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-list">
            <FAQItem 
              question="How do I connect with my partner?"
              answer={
                <div>
                  <p>To connect with your partner:</p>
                  <ol>
                    <li>Open the Hearts in Sync app</li>
                    <li>Grant HealthKit permissions when prompted</li>
                    <li>Tap "Create Connection" to generate an invite code</li>
                    <li>Share the code with your partner</li>
                    <li>Your partner opens the app and enters the code</li>
                    <li>Once accepted, you'll both see each other's heartbeats</li>
                  </ol>
                </div>
              }
            />

            <FAQItem 
              question="What are the Apple Watch requirements?"
              answer={
                <div>
                  <p>Hearts in Sync requires:</p>
                  <ul>
                    <li>Apple Watch Series 1 or later</li>
                    <li>watchOS 8.0 or later</li>
                    <li>iPhone running iOS 15.0 or later</li>
                    <li>Active Bluetooth connection between iPhone and Apple Watch</li>
                  </ul>
                  <p>Both you and your partner need compatible devices.</p>
                </div>
              }
            />

            <FAQItem 
              question="Is my heart rate data private and secure?"
              answer={
                <div>
                  <p>
                    Yes. Your privacy is our top priority. Your heart rate data is:
                  </p>
                  <ul>
                    <li>Shared <strong>only</strong> with the one person you connect with</li>
                    <li>Encrypted during transmission</li>
                    <li>Never sold or shared with third parties</li>
                    <li>Not used for advertising</li>
                    <li>Deleted within 30 days after disconnection</li>
                  </ul>
                  <p>
                    Read our full <Link to="/privacy">Privacy Policy</Link> for more details.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="Why isn't my heart rate updating in real-time?"
              answer={
                <div>
                  <p>If you're experiencing sync delays, try these troubleshooting steps:</p>
                  <ol>
                    <li>Ensure your Apple Watch is connected to your iPhone</li>
                    <li>Check that both devices have active internet connections</li>
                    <li>Verify HealthKit permissions are enabled in iOS Settings → Privacy → Health</li>
                    <li>Close and reopen the Hearts in Sync app</li>
                    <li>Restart your Apple Watch</li>
                    <li>Make sure the app has background refresh enabled</li>
                  </ol>
                  <p>If issues persist, please contact support.</p>
                </div>
              }
            />

            <FAQItem 
              question="How do I disconnect from my partner?"
              answer={
                <div>
                  <p>To disconnect from your current partner:</p>
                  <ol>
                    <li>Open Hearts in Sync</li>
                    <li>Tap the Settings icon (gear) in the top right</li>
                    <li>Select "Manage Connection"</li>
                    <li>Tap "Disconnect"</li>
                    <li>Confirm your choice</li>
                  </ol>
                  <p>
                    Once disconnected, heart rate sharing stops immediately, and your sync history 
                    will be permanently deleted after 30 days.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="Can I connect with more than one person?"
              answer={
                <div>
                  <p>
                    No. Hearts in Sync is designed for one-on-one connections only. You can only 
                    be connected to one person at a time. To connect with someone new, you must 
                    first disconnect from your current partner.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="Does the app work when I'm not wearing my Apple Watch?"
              answer={
                <div>
                  <p>
                    No. Hearts in Sync requires active heart rate data from your Apple Watch. 
                    When you're not wearing your watch, your heart rate won't be available to share. 
                    Your partner will see a "not available" status during this time.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="How much battery does the app use?"
              answer={
                <div>
                  <p>
                    Hearts in Sync is optimized for battery efficiency. Real-time heart rate monitoring 
                    uses minimal power. Typical battery impact is less than 5% per day on both iPhone 
                    and Apple Watch with normal use.
                  </p>
                  <p>
                    To conserve battery, the app intelligently adjusts update frequency based on 
                    your activity level.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="Is Hearts in Sync a medical device?"
              answer={
                <div>
                  <p>
                    <strong>No.</strong> Hearts in Sync is not a medical device and should not be used 
                    for medical diagnosis, treatment, or monitoring of health conditions.
                  </p>
                  <p>
                    The app is designed for emotional connection and visualization of heart rate data 
                    between partners. Always consult healthcare professionals for medical concerns.
                  </p>
                </div>
              }
            />

            <FAQItem 
              question="How do I delete my account and data?"
              answer={
                <div>
                  <p>To permanently delete your account:</p>
                  <ol>
                    <li>Open Settings in the Hearts in Sync app</li>
                    <li>Scroll to "Account Management"</li>
                    <li>Tap "Delete My Account"</li>
                    <li>Confirm deletion</li>
                  </ol>
                  <p>
                    All your data, including sync history, will be permanently deleted immediately. 
                    This action cannot be undone.
                  </p>
                  <p>
                    Alternatively, email us at support@heartsinsync.app with your deletion request.
                  </p>
                </div>
              }
            />
          </div>
        </section>

        <section className="additional-help">
          <h2>Still Need Help?</h2>
          <p>
            If you couldn't find the answer you were looking for, please don't hesitate to reach out. 
            Email us at <a href="mailto:support@heartsinsync.app" className="email-link">support@heartsinsync.app</a> 
            {' '}with details about your issue, and we'll get back to you as soon as possible.
          </p>
        </section>
      </div>
    </div>
  );
}

