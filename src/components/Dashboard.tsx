import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import Sidebar from './Sidebar';
import SendFile from './SendFile';
import ReceivedFiles from './ReceivedFiles';
import Settings from './Settings';
import { FileText, Users, Settings as SettingsIcon, Send } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useAuth();
  const { socket } = useSocket();

  const renderContent = () => {
    switch (activeTab) {
      case 'send':
        return <SendFile />;
      case 'received':
        return <ReceivedFiles />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Welcome, {user?.name}!
              </h2>
              <p className="text-slate-300 mb-6">
                Send and receive files securely with end-to-end encryption.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <Send className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <h3 className="font-medium text-white mb-1">Send Files</h3>
                  <p className="text-sm text-slate-400">Transfer files securely</p>
                </div>
                
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <FileText className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <h3 className="font-medium text-white mb-1">Received Files</h3>
                  <p className="text-sm text-slate-400">View your files</p>
                </div>
                
                <div className="bg-slate-700 rounded-lg p-4 text-center">
                  <SettingsIcon className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-medium text-white mb-1">Settings</h3>
                  <p className="text-sm text-slate-400">Manage your account</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;