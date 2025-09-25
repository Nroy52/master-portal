import React from 'react';

const VAULT_PIN_KEY = 'vault_pin';

export default function useVaultPin() {
  const [isPinSet, setIsPinSet] = React.useState(false);

  React.useEffect(() => {
    const pin = localStorage.getItem(VAULT_PIN_KEY);
    setIsPinSet(!!pin);
  }, []);

  const setPin = (pin) => {
    localStorage.setItem(VAULT_PIN_KEY, pin);
    setIsPinSet(true);
  };

  const checkPin = (pin) => {
    const storedPin = localStorage.getItem(VAULT_PIN_KEY);
    return pin === storedPin;
  };

  const clearPin = () => {
    localStorage.removeItem(VAULT_PIN_KEY);
    setIsPinSet(false);
  };

  return { isPinSet, setPin, checkPin, clearPin };
}
