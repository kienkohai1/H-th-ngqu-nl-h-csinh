/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Grades from './components/Grades';
import Attendance from './components/Attendance';
import Schedule from './components/Schedule';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState('overview');

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'overview':
        return <Dashboard />;
      case 'grades':
        return <Grades />;
      case 'attendance':
        return <Attendance />;
      case 'schedule':
        return <Schedule />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentTab={currentTab} 
      onTabChange={setCurrentTab}
      onLogout={() => {
        setIsAuthenticated(false);
        setCurrentTab('overview');
      }}
    >
      {renderContent()}
    </Layout>
  );
}
