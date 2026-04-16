import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
import { DashboardPage } from './pages/dashboard/DashboardPage';

function Layout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b px-6 py-4 flex items-center gap-3">
        <h1 className="text-xl font-bold text-foreground">NYC Taxi Dashboard</h1>
        <span className="text-sm text-muted-foreground">samples.nyctaxi.trips</span>
      </header>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [{ path: '/', element: <DashboardPage /> }],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
