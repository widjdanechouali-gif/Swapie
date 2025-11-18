import { useState } from 'react';
import './Settings.css';

export default function Settings() {
  const [pushNotifications, setPushNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [colorMode, setColorMode] = useState(false);
  const [privacyMode, setPrivacyMode] = useState(false);

  const WalletIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="4" width="18" height="12" rx="2" stroke="#95938e" strokeWidth="2"/>
      <path d="M1 8h18" stroke="#95938e" strokeWidth="2"/>
      <circle cx="15" cy="13" r="1.5" fill="#95938e"/>
    </svg>
  );

  const HistoryIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="8" stroke="#95938e" strokeWidth="2"/>
      <polyline points="10 6 10 10 14 12" stroke="#95938e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const UserIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#95938e" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="7" r="4" stroke="#95938e" strokeWidth="2"/>
    </svg>
  );

  const LockIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="11" width="14" height="6" rx="2" stroke="#95938e" strokeWidth="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#95938e" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

  const BellIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 2a6 6 0 0 0-6 6v3l-1 2h16l-1-2v-3a6 6 0 0 0-6-6z" stroke="#95938e" strokeWidth="2"/>
      <path d="M10 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="#95938e"/>
    </svg>
  );

  const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="#95938e" strokeWidth="2"/>
      <path d="M2 6l8 5 8-5" stroke="#95938e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const MoonIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="#95938e" strokeWidth="2"/>
    </svg>
  );

  const EyeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#95938e" strokeWidth="2"/>
      <circle cx="12" cy="12" r="3" stroke="#95938e" strokeWidth="2"/>
    </svg>
  );

  const LogOutIcon = () => (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="#1C3F3A" strokeWidth="2" strokeLinecap="round"/>
      <polyline points="16 8 20 12 16 16" stroke="#1C3F3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="9" y1="12" x2="20" y2="12" stroke="#1C3F3A" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

  const EditIcon = () => (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" stroke="#2d3436" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">Manage your account and preferences</p>
      </div>

      <section className="settings-section">
        <h2 className="section-title">Points & Balance</h2>
        
        <div className="settings-item">
          <div className="item-left">
            <WalletIcon />
            <div>
              <p className="item-label">See Points</p>
              <p className="item-description">View your current points balance</p>
            </div>
          </div>
          <button className="action-btn">View</button>
        </div>

        <div className="settings-item">
          <div className="item-left">
            <HistoryIcon />
            <div>
              <p className="item-label">See Transactions</p>
              <p className="item-description">View your transaction history</p>
            </div>
          </div>
          <button className="history-btn">History</button>
        </div>
      </section>

      <section className="settings-section">
        <h2 className="section-title">Account</h2>
        
        <div className="settings-item">
          <div className="item-left">
            <UserIcon />
            <div>
              <p className="item-label">Profile Information</p>
              <p className="item-description">Update your personal details</p>
            </div>
          </div>
          <button className="edit-btn">
            <EditIcon />
            Edit
          </button>
        </div>

        <div className="settings-item">
          <div className="item-left">
            <LockIcon />
            <div>
              <p className="item-label">Password</p>
              <p className="item-description">Change your password</p>
            </div>
          </div>
          <button className="change-btn">Change</button>
        </div>
      </section>

      <section className="settings-section">
        <h2 className="section-title">Notifications</h2>
        
        <div className="settings-item">
          <div className="item-left">
            <BellIcon />
            <div>
              <p className="item-label">Push Notifications</p>
              <p className="item-description">Receive notifications about your orders</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={pushNotifications}
              onChange={() => setPushNotifications(!pushNotifications)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="settings-item">
          <div className="item-left">
            <MailIcon />
            <div>
              <p className="item-label">Email Notifications</p>
              <p className="item-description">Get updates via email</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={() => setEmailNotifications(!emailNotifications)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </section>

      <section className="settings-section">
        <h2 className="section-title">Preferences</h2>
        
        <div className="settings-item">
          <div className="item-left">
            <MoonIcon />
            <div>
              <p className="item-label">Color mode</p>
              <p className="item-description">Dark mode</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={colorMode}
              onChange={() => setColorMode(!colorMode)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="settings-item">
          <div className="item-left">
            <EyeIcon />
            <div>
              <p className="item-label">Privacy Mode</p>
              <p className="item-description">Hide your online status</p>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={privacyMode}
              onChange={() => setPrivacyMode(!privacyMode)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </section>

      <div className="logout-section">
        <button className="logout-link">
          <LogOutIcon />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}