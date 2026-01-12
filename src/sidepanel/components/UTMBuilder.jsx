import React, { useState, useEffect } from 'react';
import { Link, AlertCircle, CheckCircle, Copy, ExternalLink } from 'lucide-react';

function UTMBuilder({ context }) {
  const [destinationUrl, setDestinationUrl] = useState('');
  const [utmParams, setUtmParams] = useState({
    source: '',
    medium: 'cpc',
    campaign: '',
    term: '',
    content: '',
  });
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [validation, setValidation] = useState(null);
  const [copied, setCopied] = useState(false);

  // Auto-populate source based on current platform
  useEffect(() => {
    if (context.platform !== 'idle') {
      setUtmParams(prev => ({
        ...prev,
        source: context.platform,
      }));
    }
  }, [context.platform]);

  const validateUrl = (url) => {
    if (!url) {
      return { isValid: false, message: 'URL is required' };
    }

    // Check for spaces
    if (/\s/.test(url)) {
      return { isValid: false, message: 'URL contains spaces - remove all whitespace' };
    }

    // Check for illegal characters
    if (/[<>"]/.test(url)) {
      return { isValid: false, message: 'URL contains illegal characters (< > ")' };
    }

    // Check if it starts with http
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return { isValid: false, message: 'URL must start with http:// or https://' };
    }

    // Try to parse as URL
    try {
      new URL(url);
      return { isValid: true, message: 'URL is valid and ready for UTM parameters' };
    } catch (e) {
      return { isValid: false, message: 'URL is malformed - check format' };
    }
  };

  const handleGenerateUtm = () => {
    const validationResult = validateUrl(destinationUrl);
    setValidation(validationResult);

    if (validationResult.isValid) {
      try {
        const url = new URL(destinationUrl);
        
        // Add UTM parameters
        if (utmParams.source) url.searchParams.set('utm_source', utmParams.source);
        if (utmParams.medium) url.searchParams.set('utm_medium', utmParams.medium);
        if (utmParams.campaign) url.searchParams.set('utm_campaign', utmParams.campaign);
        if (utmParams.term) url.searchParams.set('utm_term', utmParams.term);
        if (utmParams.content) url.searchParams.set('utm_content', utmParams.content);

        setGeneratedUrl(url.toString());
      } catch (e) {
        setValidation({ isValid: false, message: 'Error generating URL' });
      }
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card">
      {/* Destination URL Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Destination URL
        </label>
        <div className="relative">
          <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={destinationUrl}
            onChange={(e) => setDestinationUrl(e.target.value)}
            placeholder="https://example.com/landing-page"
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* UTM Parameters */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Source *
          </label>
          <input
            type="text"
            value={utmParams.source}
            onChange={(e) => setUtmParams({ ...utmParams, source: e.target.value })}
            placeholder="linkedin"
            className="input-field text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Medium *
          </label>
          <select
            value={utmParams.medium}
            onChange={(e) => setUtmParams({ ...utmParams, medium: e.target.value })}
            className="input-field text-sm"
          >
            <option value="cpc">CPC</option>
            <option value="social">Social</option>
            <option value="email">Email</option>
            <option value="display">Display</option>
            <option value="organic">Organic</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Campaign Name *
          </label>
          <input
            type="text"
            value={utmParams.campaign}
            onChange={(e) => setUtmParams({ ...utmParams, campaign: e.target.value })}
            placeholder="Q1_2026_Awareness"
            className="input-field text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Term (Optional)
          </label>
          <input
            type="text"
            value={utmParams.term}
            onChange={(e) => setUtmParams({ ...utmParams, term: e.target.value })}
            placeholder="keyword"
            className="input-field text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Content (Optional)
          </label>
          <input
            type="text"
            value={utmParams.content}
            onChange={(e) => setUtmParams({ ...utmParams, content: e.target.value })}
            placeholder="ad-variant-a"
            className="input-field text-sm"
          />
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerateUtm}
        disabled={!destinationUrl || !utmParams.source || !utmParams.campaign}
        className="btn-primary w-full mb-4"
      >
        🚀 Generate Verified UTMs
      </button>

      {/* Validation Messages */}
      {validation && (
        <div className={validation.isValid ? 'validation-success' : 'validation-error'}>
          {validation.isValid ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <div>
            <div className="font-medium">
              {validation.isValid ? '✅ Ready for Launch' : '⚠️ Validation Failed'}
            </div>
            <div className="text-xs mt-0.5">{validation.message}</div>
          </div>
        </div>
      )}

      {/* Generated URL */}
      {generatedUrl && validation?.isValid && (
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-700">Generated URL</span>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="text-xs px-2 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-2 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                Test
              </a>
            </div>
          </div>
          <div className="text-xs text-slate-600 break-all font-mono bg-white p-2 rounded border border-slate-200">
            {generatedUrl}
          </div>
        </div>
      )}
    </div>
  );
}

export default UTMBuilder;
