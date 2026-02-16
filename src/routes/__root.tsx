import { TanStackDevtools } from '@tanstack/react-devtools';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import Header from '../components/header';

export const Route = createRootRoute({
  component: () => (
    <>
      <header className="sticky top-4 px-4 z-50">
        <nav className="relative max-w-7xl w-full mx-auto px-6 py-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Mock-E
            </div>
            <div className="flex items-center gap-6">
              {/* Add navigation items here */}
            </div>
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  ),
});
