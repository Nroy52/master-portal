import React from 'react';
import useVaultPin from './useVaultPin.js';

export default function VaultPinGate({ children }) {
  const { isPinSet, checkPin, setPin } = useVaultPin();
  const [showGate, setShowGate] = React.useState(true);
  const [error, setError] = React.useState(null);
  const pinInputRef = React.useRef(null);

  if (!isPinSet) {
    // First time setup
    const handleSetPin = (e) => {
      e.preventDefault();
      const pin = pinInputRef.current.value;
      if (pin.length < 4) {
        setError('PIN must be at least 4 digits');
        return;
      }
      setPin(pin);
      setShowGate(false);
    };

    return (
      <div className="min-h-screen grid place-items-center p-8">
        <form onSubmit={handleSetPin} className="max-w-sm w-full bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-2xl font-semibold mb-2">Create Vault PIN</h1>
          <p className="text-slate-600 mb-6">Set a PIN to protect your vault.</p>
          <input
            ref={pinInputRef}
            type="password"
            className="w-full px-4 py-2 border border-slate-300 rounded-xl mb-4"
            placeholder="Enter 4-digit PIN"
          />
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button type="submit" className="btn w-full">Set PIN</button>
        </form>
      </div>
    );
  }

  if (showGate) {
    const handleUnlock = (e) => {
      e.preventDefault();
      const pin = pinInputRef.current.value;
      if (checkPin(pin)) {
        setShowGate(false);
      } else {
        setError('Incorrect PIN');
      }
    };

    return (
      <div className="min-h-screen grid place-items-center p-8">
        <form onSubmit={handleUnlock} className="max-w-sm w-full bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-2xl font-semibold mb-2">Enter Vault PIN</h1>
          <p className="text-slate-600 mb-6">Your vault is locked.</p>
          <input
            ref={pinInputRef}
            type="password"
            className="w-full px-4 py-2 border border-slate-300 rounded-xl mb-4"
            placeholder="Enter PIN"
          />
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button type="submit" className="btn w-full">Unlock</button>
        </form>
      </div>
    );
  }

  return children;
}
