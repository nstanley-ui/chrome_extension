import React from 'react';
import { Activity, Pause, Linkedin, Mail, Cloud } from 'lucide-react';

const platformIcons = {
  linkedin: Linkedin,
  marketo: Mail,
  salesforce: Cloud,
  idle: Pause,
};

const platformNames = {
  linkedin: 'LinkedIn Ad Manager',
  marketo: 'Marketo Campaigns',
  salesforce: 'Salesforce',
  idle: 'No Active Platform',
};

const platformColors = {
  linkedin: 'bg-blue-100 text-blue-700 border-blue-200',
  marketo: 'bg-purple-100 text-purple-700 border-purple-200',
  salesforce: 'bg-sky-100 text-sky-700 border-sky-200',
  idle: 'bg-gray-100 text-gray-600 border-gray-200',
};

function StatusIndicator({ context }) {
  const isActive = context.platform !== 'idle';
  const Icon = platformIcons[context.platform] || Pause;
  const platformName = platformNames[context.platform] || 'Unknown';
  const platformColor = platformColors[context.platform] || platformColors.idle;

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isActive ? 'bg-green-100 animate-pulse-slow' : 'bg-gray-100'}`}>
            <Activity className={`w-6 h-6 ${isActive ? 'text-green-600' : 'text-gray-400'}`} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-slate-700">System Status</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="text-xs text-slate-600">
                {isActive ? 'Active Monitoring' : 'Idle'}
              </span>
            </div>
          </div>
        </div>
        <span className={`status-badge ${isActive ? 'status-active' : 'status-idle'}`}>
          {isActive ? '🟢 LIVE' : '⚪ IDLE'}
        </span>
      </div>

      {/* Platform Detection */}
      <div className={`p-3 rounded-lg border ${platformColor} transition-all duration-300`}>
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-5 h-5" />
          <span className="font-medium text-sm">{platformName}</span>
        </div>
        {context.domain && (
          <div className="text-xs opacity-75 truncate">
            {context.domain}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      {isActive && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="text-center p-2 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">Checks</div>
            <div className="text-lg font-bold text-slate-800">0</div>
          </div>
          <div className="text-center p-2 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">Errors</div>
            <div className="text-lg font-bold text-red-600">0</div>
          </div>
          <div className="text-center p-2 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">UTMs</div>
            <div className="text-lg font-bold text-green-600">0</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StatusIndicator;
