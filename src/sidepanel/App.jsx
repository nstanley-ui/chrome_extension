import React, { useState, useEffect } from 'react';
import StatusIndicator from './components/StatusIndicator';
import UTMBuilder from './components/UTMBuilder';
import CampaignMatcher from './components/CampaignMatcher';
import { Rocket, Shield, Zap } from 'lucide-react';

function App() {
  const [context, setContext] = useState({
    platform: 'idle',
    url: '',
    domain: '',
  });

  // Listen for context changes from storage
  useEffect(() => {
    // Initial load
    chrome.storage.local.get(['currentContext'], (result) => {
      if (result.currentContext) {
        setContext(result.currentContext);
      }
    });

    // Listen for changes
    const listener = (changes, areaName) => {
      if (areaName === 'local' && changes.currentContext) {
        setContext(changes.currentContext.newValue);
      }
    };

    chrome.storage.onChanged.addListener(listener);

    // Poll for active tab changes every 2 seconds
    const interval = setInterval(() => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          const url = new URL(tabs[0].url);
          const domain = url.hostname;
          
          let platform = 'idle';
          if (domain.includes('linkedin.com')) {
            platform = 'linkedin';
          } else if (domain.includes('marketo.com')) {
            platform = 'marketo';
          } else if (domain.includes('salesforce.com')) {
            platform = 'salesforce';
          }
          
          setContext({
            url: tabs[0].url,
            domain: domain,
            platform: platform,
            timestamp: Date.now(),
          });
        }
      });
    }, 2000);

    return () => {
      chrome.storage.onChanged.removeListener(listener);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Mojo</h1>
            <p className="text-xs text-slate-500">Trust-First Marketing OS</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Shield className="w-4 h-4 text-green-500" />
          <span>Flight Check Dashboard</span>
        </div>
      </div>

      {/* Status Indicator */}
      <StatusIndicator context={context} />

      {/* UTM Builder */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-5 h-5 text-blue-500" />
          <h2 className="text-lg font-semibold text-slate-800">UTM Builder & Validator</h2>
        </div>
        <UTMBuilder context={context} />
      </div>

      {/* Campaign Matcher */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-green-500" />
          <h2 className="text-lg font-semibold text-slate-800">Campaign Match</h2>
        </div>
        <CampaignMatcher />
      </div>

      {/* Footer */}
      <div className="mt-8 pt-4 border-t border-slate-200">
        <p className="text-xs text-center text-slate-500">
          Mojo v1.0.0 - Your Marketing Co-pilot
        </p>
      </div>
    </div>
  );
}

export default App;
