import React, { useState } from 'react';
import './Settings.css';

const Settings = ({ isOpen, onClose, tema, onTemaChange, fontSize, onFontSizeChange, accentColor, onAccentColorChange }) => {
  const [activeTab, setActiveTab] = useState('preferences');

  if (!isOpen) return null;

  const isDark = tema === 'dark';

  // Dati About
  const appVersion = '1.0.0';
  const developer = 'Alessandro Attino';
  const githubUrl = 'https://github.com/aleattino/crudocotto-new';
  const license = 'MIT';

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className={`settings-modal ${isDark ? 'dark' : 'light'}`} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="settings-header">
          <h2 className="settings-title">Impostazioni</h2>
          <button
            onClick={onClose}
            className="settings-close-btn"
            aria-label="Chiudi impostazioni"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="settings-tabs">
          <button
            onClick={() => setActiveTab('preferences')}
            className={`settings-tab ${activeTab === 'preferences' ? 'active' : ''}`}
          >
            Preferenze
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`settings-tab ${activeTab === 'about' ? 'active' : ''}`}
          >
            About
          </button>
        </div>

        {/* Content */}
        <div className="settings-content">
          {activeTab === 'preferences' && (
            <div className="settings-section preferences-section">
              {/* Tema */}
              <div className="preference-group">
                <h3 className="preference-title">Tema</h3>
                <div className="preference-control">
                  <button
                    onClick={() => onTemaChange('light')}
                    className={`theme-btn ${tema === 'light' ? 'active' : ''}`}
                  >
                    ☀️ Chiaro
                  </button>
                  <button
                    onClick={() => onTemaChange('dark')}
                    className={`theme-btn ${tema === 'dark' ? 'active' : ''}`}
                  >
                    🌙 Scuro
                  </button>
                </div>
              </div>

              {/* Dimensione Font */}
              <div className="preference-group">
                <h3 className="preference-title">Dimensione Font</h3>
                <div className="preference-control">
                  <div className="font-size-options">
                    <button
                      onClick={() => onFontSizeChange('small')}
                      className={`font-size-btn ${fontSize === 'small' ? 'active' : ''}`}
                    >
                      A
                    </button>
                    <button
                      onClick={() => onFontSizeChange('medium')}
                      className={`font-size-btn medium ${fontSize === 'medium' ? 'active' : ''}`}
                    >
                      A
                    </button>
                    <button
                      onClick={() => onFontSizeChange('large')}
                      className={`font-size-btn large ${fontSize === 'large' ? 'active' : ''}`}
                    >
                      A
                    </button>
                  </div>
                  <div className="font-size-labels">
                    <span>Piccolo</span>
                    <span>Medio</span>
                    <span>Grande</span>
                  </div>
                </div>
              </div>

              {/* Colore Accento */}
              <div className="preference-group">
                <h3 className="preference-title">Colore Accento</h3>
                <div className="preference-control">
                  <div className="accent-colors">
                    <button
                      onClick={() => onAccentColorChange('blue')}
                      className={`accent-color-btn blue ${accentColor === 'blue' ? 'active' : ''}`}
                      aria-label="Blu"
                    />
                    <button
                      onClick={() => onAccentColorChange('green')}
                      className={`accent-color-btn green ${accentColor === 'green' ? 'active' : ''}`}
                      aria-label="Verde"
                    />
                    <button
                      onClick={() => onAccentColorChange('orange')}
                      className={`accent-color-btn orange ${accentColor === 'orange' ? 'active' : ''}`}
                      aria-label="Arancione"
                    />
                    <button
                      onClick={() => onAccentColorChange('purple')}
                      className={`accent-color-btn purple ${accentColor === 'purple' ? 'active' : ''}`}
                      aria-label="Viola"
                    />
                    <button
                      onClick={() => onAccentColorChange('red')}
                      className={`accent-color-btn red ${accentColor === 'red' ? 'active' : ''}`}
                      aria-label="Rosso"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="settings-section about-section">
              <div className="about-logo">
                <h1 className="about-app-name">CrudoCotto</h1>
                <p className="about-tagline">Convertitore Crudo-Cotto</p>
              </div>

              <div className="about-info">
                <div className="about-item">
                  <span className="about-label">Versione</span>
                  <span className="about-value">v{appVersion}</span>
                </div>

                <div className="about-item">
                  <span className="about-label">Sviluppatore</span>
                  <span className="about-value">{developer}</span>
                </div>

                <div className="about-item">
                  <span className="about-label">GitHub</span>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-link"
                  >
                    {githubUrl}
                  </a>
                </div>

                <div className="about-item">
                  <span className="about-label">Licenza</span>
                  <span className="about-value">{license}</span>
                </div>
              </div>

              <div className="about-description">
                <p>
                  CrudoCotto è un'app web che ti aiuta a convertire le quantità degli alimenti
                  tra crudo e cotto, utilizzando fattori di conversione scientifici per pasta,
                  riso, verdure, carne, pesce e legumi.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
