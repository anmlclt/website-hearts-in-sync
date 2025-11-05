import { Link } from 'react-router-dom';
import './StaticPage.css';

export default function Privacy() {
  return (
    <div className="static-page">
      <div className="static-content">
        <Link to="/" className="back-link">← Back to Home</Link>
        
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last Updated: November 5, 2025</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Hearts in Sync ("we," "our," or "the App") is committed to protecting your privacy. This Privacy Policy 
            explains how we collect, use, store, and protect your personal information, particularly your sensitive 
            health data.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <h3>Health Data</h3>
          <p>
            With your explicit permission, we collect real-time heart rate data from your Apple Watch via Apple's 
            HealthKit framework. This includes:
          </p>
          <ul>
            <li>Current heart rate (beats per minute)</li>
            <li>Timestamp of heart rate readings</li>
            <li>Historical heart rate patterns for sync history visualization</li>
          </ul>
          
          <h3>Account Information</h3>
          <ul>
            <li>User identifier (anonymized)</li>
            <li>Connection status with your paired user</li>
            <li>Invite codes (temporary, for pairing only)</li>
          </ul>
          
          <h3>Device Information</h3>
          <ul>
            <li>iOS version</li>
            <li>Apple Watch model</li>
            <li>App version</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>Your data is used exclusively for:</p>
          <ul>
            <li>Displaying real-time heart rate to your connected partner</li>
            <li>Creating sync history visualizations</li>
            <li>Maintaining your private connection</li>
            <li>Improving App performance and reliability</li>
          </ul>
          <p>
            <strong>We never:</strong> sell your data, share it with third parties for advertising, 
            or use it for any purpose beyond the core App functionality.
          </p>
        </section>

        <section>
          <h2>4. Data Sharing</h2>
          <p>
            Your heart rate data is shared <strong>only</strong> with the one person you explicitly connect with 
            through the App. No other users, organizations, or third parties have access to your data.
          </p>
          <p>
            When you accept a connection invite, you are consenting to share your heart rate data with that 
            specific person in real-time.
          </p>
        </section>

        <section>
          <h2>5. Data Storage and Security</h2>
          <p>
            We implement industry-standard security measures to protect your data:
          </p>
          <ul>
            <li>End-to-end encryption for data transmission</li>
            <li>Secure cloud storage with access controls</li>
            <li>Regular security audits and updates</li>
            <li>No storage of raw heart rate data longer than necessary for sync history</li>
          </ul>
          <p>
            Historical data is retained only as long as your connection remains active. Upon disconnection, 
            data is permanently deleted within 30 days.
          </p>
        </section>

        <section>
          <h2>6. Your Rights and Control</h2>
          <p>You have the right to:</p>
          <ul>
            <li><strong>Disconnect:</strong> Stop sharing data at any time through App settings</li>
            <li><strong>Delete:</strong> Request deletion of all your data by contacting support</li>
            <li><strong>Export:</strong> Request a copy of your stored data</li>
            <li><strong>Revoke:</strong> Withdraw HealthKit permissions through iOS Settings</li>
          </ul>
        </section>

        <section>
          <h2>7. HealthKit and Apple Watch</h2>
          <p>
            Hearts in Sync uses Apple's HealthKit framework to access heart rate data. We comply with Apple's 
            strict privacy guidelines:
          </p>
          <ul>
            <li>Health data is never sent to advertising platforms</li>
            <li>Data is not used for marketing or analytics beyond App improvement</li>
            <li>We do not combine health data with other data sources</li>
          </ul>
        </section>

        <section>
          <h2>8. Children's Privacy</h2>
          <p>
            Hearts in Sync is not intended for children under 13. We do not knowingly collect personal information 
            from children under 13. If we become aware of such data, we will delete it immediately.
          </p>
        </section>

        <section>
          <h2>9. Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Significant changes will be communicated through the App. 
            Continued use after changes indicates acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            For privacy-related questions, data requests, or concerns, please visit our <Link to="/support">Support page</Link>.
          </p>
        </section>

        <section>
          <h2>11. Legal Compliance</h2>
          <p>
            We comply with applicable data protection laws, including GDPR (for EU users) and CCPA (for California residents). 
            If you have specific regional privacy rights, please contact us for assistance.
          </p>
        </section>
      </div>
    </div>
  );
}

