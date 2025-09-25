import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import './styles.css';

import Dashboard from './screens/Dashboard.jsx';
import TopicPage from './screens/TopicPage.jsx';
import PillarPage from './screens/PillarPage.jsx';
import Vault from './screens/Vault.jsx';
import Review from './screens/Review.jsx';
import Contacts from './screens/Network.jsx';

// 👇 NEW
import VaultPinGate from './security/VaultPin.jsx';

function RouteError() {
  return (
    <div class="min-h-screen grid place-items-center p-8 text-center">
      <div class="max-w-lg">
        <h1 class="text-2xl font-semibold mb-2">Page not found</h1>
        <a href="/" class="btn mt-2">Go to Dashboard</a>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  { path: '/', element: <Dashboard/>, errorElement: <RouteError/> },
  { path: '/contacts', element: <Contacts/>, errorElement: <RouteError/> },

  // 👇 PIN-gated routes
  { path: '/vault', element: <VaultPinGate><Vault/></VaultPinGate>, errorElement: <RouteError/> },
  { path: '/vault/review', element: <VaultPinGate><Review/></VaultPinGate>, errorElement: <RouteError/> },

  { path: '/topic/:topicId', element: <TopicPage/>, errorElement: <RouteError/> },
  { path: '/pillar/:topicId/:pillarId', element: <PillarPage/>, errorElement: <RouteError/> },
  { path: '*', element: <Navigate to="/" replace /> },
]);

createRoot(document.getElementById('root')).render(<RouterProvider router={router}/>)