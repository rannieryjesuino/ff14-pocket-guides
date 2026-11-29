import React, { useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PersonalStateProvider, usePersonalState } from './state/PersonalStateContext';
import { AppHeader } from './components/AppHeader';
import { PreferencesModal } from './components/PreferencesModal';
import { UnlockTrackerModal } from './components/UnlockTrackerModal';
import { HomePage } from './pages/HomePage';
import { EncounterPage } from './pages/EncounterPage';
import { getMessages } from './i18n';

const AppLayout: React.FC = () => {
  const { state } = usePersonalState();
  const t = getMessages(state.locale);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [unlocksOpen, setUnlocksOpen] = useState(false);

  return (
    <div className="app-shell">
      <AppHeader
        onOpenPreferences={() => setPrefsOpen(true)}
        onOpenUnlocks={() => setUnlocksOpen(true)}
      />

      <main className="main-container">
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenUnlocks={() => setUnlocksOpen(true)} />}
          />
          <Route path="/duty/:dutyId" element={<EncounterPage />} />
          <Route path="/duty/:dutyId/:variantId" element={<EncounterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <div className="app-footer__inner">{t.app.disclaimer}</div>
      </footer>

      <PreferencesModal open={prefsOpen} onClose={() => setPrefsOpen(false)} />
      <UnlockTrackerModal open={unlocksOpen} onClose={() => setUnlocksOpen(false)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <PersonalStateProvider>
      <HashRouter>
        <AppLayout />
      </HashRouter>
    </PersonalStateProvider>
  );
};

export default App;
