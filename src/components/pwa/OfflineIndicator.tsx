import React from 'react';
import { WifiOff } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useOnlineStatus } from '../../services/pwa/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-md items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 shadow-lg sm:left-4 sm:right-auto"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
      <span>{t.pwa.offlineBadge}</span>
    </div>
  );
};
