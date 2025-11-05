import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function Terms() {
  return (
    <div className="static-page">
      <div className="static-content">
        <Link to="/" className="back-link">← Back to Home</Link>
        
        <h1>Terms of Service</h1>
        <p className="last-updated">Last Updated: November 5, 2025</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By downloading, installing, or using Hearts in Sync ("the App"), you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use the App.
          </p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p>
            Hearts in Sync is an iOS application that allows two users to share real-time heart rate data collected 
            from Apple Watch devices. The App facilitates emotional connection between users by visualizing synchronized 
            biometric data.
          </p>
        </section>

        <section>
          <h2>3. Eligibility</h2>
          <p>
            You must be at least 13 years old to use Hearts in Sync. By using the App, you represent and warrant that 
            you meet this age requirement and have the legal capacity to enter into these Terms.
          </p>
        </section>

        <section>
          <h2>4. User Responsibilities</h2>
          <p>You agree to:</p>
          <ul>
            <li>Provide accurate information when using the App</li>
            <li>Maintain the security of your account and device</li>
            <li>Use the App only for its intended purpose of connecting with one other person</li>
            <li>Not attempt to access or interfere with other users' data</li>
            <li>Not use the App for any illegal or unauthorized purpose</li>
          </ul>
        </section>

        <section>
          <h2>5. Health Data</h2>
          <p>
            Hearts in Sync accesses heart rate data through Apple's HealthKit framework. This data is considered 
            sensitive personal information. You acknowledge that:
          </p>
          <ul>
            <li>Heart rate data is not medical advice and should not be used for medical diagnosis</li>
            <li>The App is designed for emotional connection, not medical monitoring</li>
            <li>You should consult healthcare professionals for medical concerns</li>
            <li>We are not liable for any health-related decisions made based on App data</li>
          </ul>
        </section>

        <section>
          <h2>6. Privacy and Data Sharing</h2>
          <p>
            By connecting with another user, you explicitly consent to sharing your real-time heart rate data with 
            that specific person. You can disconnect at any time through the App settings. Please review our 
            <Link to="/privacy"> Privacy Policy</Link> for detailed information about data handling.
          </p>
        </section>

        <section>
          <h2>7. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your access to the App at any time, with or without cause, 
            including but not limited to violations of these Terms.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            Hearts in Sync is provided "as is" without warranties of any kind. We are not liable for any direct, 
            indirect, incidental, or consequential damages arising from your use of the App.
          </p>
        </section>

        <section>
          <h2>9. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Continued use of the App after changes 
            constitutes acceptance of the modified Terms.
          </p>
        </section>

        <section>
          <h2>10. Contact</h2>
          <p>
            For questions about these Terms, please visit our <Link to="/support">Support page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}

