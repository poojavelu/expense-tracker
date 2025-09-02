import { ReactNode, useMemo } from 'react';
import { RelayEnvironmentProvider } from 'react-relay';
import { createRelayEnvironment } from '../relay/environment';
import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  const environment = useMemo(() => createRelayEnvironment(), []);
  return (
    <html lang="en">
      <body>
        <RelayEnvironmentProvider environment={environment}>
          {children}
        </RelayEnvironmentProvider>
      </body>
    </html>
  );
}
