import React, { useState } from 'react';
import { Database, Loader, CheckCircle, AlertTriangle } from 'lucide-react';

function CampaignMatcher() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheckMarketo = () => {
    setLoading(true);
    setResult(null);

    // Simulate API call to background script
    chrome.runtime.sendMessage(
      { type: 'CHECK_MARKETO' },
      (response) => {
        setTimeout(() => {
          setLoading(false);
          setResult(response);
        }, 2000);
      }
    );
  };

  return (
    <div className="card">
      <div className="mb-4">
        <p className="text-sm text-slate-600 mb-4">
          Verify campaign exists in Marketo and check naming convention compliance.
        </p>
        
        <button
          onClick={handleCheckMarketo}
          disabled={loading}
          className="btn-success w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Checking Marketo...
            </>
          ) : (
            <>
              <Database className="w-4 h-4" />
              Check Marketo
            </>
          )}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3">
            <Loader className="w-5 h-5 text-blue-600 animate-spin flex-shrink-0" />
            <div>
              <div className="text-sm font-medium text-blue-800">
                Connecting to Marketo API...
              </div>
              <div className="text-xs text-blue-600 mt-1">
                Verifying campaign data and naming conventions
              </div>
            </div>
          </div>
          
          {/* Loading Progress */}
          <div className="mt-3">
            <div className="w-full bg-blue-200 rounded-full h-1.5">
              <div className="bg-blue-600 h-1.5 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Success Result */}
      {result && result.success && !loading && (
        <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg shadow-sm">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-bold text-green-800 mb-2">
                ✅ Campaign Match Confirmed
              </div>
              <div className="text-sm text-green-700 mb-3">
                {result.message}
              </div>
              
              {/* Campaign Details */}
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500">Campaign ID:</span>
                    <div className="font-mono font-bold text-green-700">{result.campaignId}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Status:</span>
                    <div className="font-medium text-green-600">✓ Active</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500">Campaign Name:</span>
                    <div className="font-medium text-slate-700">{result.campaignName}</div>
                  </div>
                </div>
              </div>

              {/* Naming Convention Check */}
              <div className="mt-3 flex items-center gap-2 text-xs">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-700 font-medium">
                  Naming Convention: PASSED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error State (for future use) */}
      {result && !result.success && !loading && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <div className="text-sm font-medium text-red-800">
                Campaign Not Found
              </div>
              <div className="text-xs text-red-600 mt-1">
                No matching campaign found in Marketo. Please verify the campaign name.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
        <div className="text-xs text-slate-600">
          <div className="font-medium mb-1">Plumbing Check Details:</div>
          <ul className="list-disc list-inside space-y-1 text-slate-500">
            <li>Verifies campaign exists in Marketo</li>
            <li>Checks naming convention compliance</li>
            <li>Validates campaign status</li>
            <li>Confirms data sync integrity</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CampaignMatcher;
