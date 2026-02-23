import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Shield, Info } from 'lucide-react';

const Settings: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-white mb-6">Settings</h2>
        
        <div className="space-y-6">
          {/* Profile Information */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Profile Information</span>
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                <div className="bg-slate-600 rounded-lg px-3 py-2 text-white">
                  {user?.name}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                <div className="bg-slate-600 rounded-lg px-3 py-2 text-white flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <span>{user?.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Security</span>
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">End-to-End Encryption</p>
                  <p className="text-sm text-slate-400">All files are encrypted by default</p>
                </div>
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                  Enabled
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Secure Connections</p>
                  <p className="text-sm text-slate-400">All data transmitted over HTTPS</p>
                </div>
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                  Active
                </div>
              </div>
            </div>
          </div>

          {/* Application Info */}
          <div className="bg-slate-700 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center space-x-2">
              <Info className="h-5 w-5" />
              <span>Application Info</span>
            </h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Version:</span>
                <span className="text-white">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max file size:</span>
                <span className="text-white">50 MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Supported formats:</span>
                <span className="text-white">All file types</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;