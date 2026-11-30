/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LanguageProvider } from './contexts/LanguageContext';
import { WorkspaceStatusProvider } from './contexts/WorkspaceStatusContext';
import { AppRouter } from './router/AppRouter';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <WorkspaceStatusProvider>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </WorkspaceStatusProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
