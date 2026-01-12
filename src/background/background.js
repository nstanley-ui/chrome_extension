// Background Service Worker for Mojo Extension
console.log('Mojo Background Service Worker Loaded');

// Open side panel when extension icon is clicked
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received message:', message);
  
  if (message.type === 'PAGE_CONTEXT') {
    // Store the current page context
    chrome.storage.local.set({
      currentContext: {
        url: message.url,
        domain: message.domain,
        platform: message.platform,
        timestamp: Date.now(),
      }
    });
    sendResponse({ success: true });
  }
  
  if (message.type === 'VALIDATE_UTM') {
    // Mock UTM validation
    const { url } = message;
    const hasIllegalChars = /[\s<>"]/.test(url);
    const isValid = !hasIllegalChars && url.startsWith('http');
    
    sendResponse({
      isValid,
      message: isValid ? 'URL is valid' : 'URL contains illegal characters or is malformed'
    });
  }
  
  if (message.type === 'CHECK_MARKETO') {
    // Mock Marketo API call - simulate 2 second delay
    setTimeout(() => {
      sendResponse({
        success: true,
        campaignId: '12345',
        campaignName: 'Q1_2026_LinkedIn_Awareness',
        message: 'Campaign ID [12345] found in Marketo. Naming Convention Matches.'
      });
    }, 2000);
    
    // Return true to indicate we'll send response asynchronously
    return true;
  }
  
  return true;
});

// Initialize side panel settings
chrome.runtime.onInstalled.addListener(() => {
  console.log('Mojo Extension Installed');
  
  // Set default storage values
  chrome.storage.local.set({
    currentContext: {
      platform: 'idle',
      url: '',
      domain: '',
    },
    settings: {
      autoDetect: true,
      defaultSource: 'linkedin',
      defaultMedium: 'cpc',
    }
  });
});

// Listen for tab updates to track context
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const url = new URL(tab.url);
    const domain = url.hostname;
    
    let platform = 'idle';
    if (domain.includes('linkedin.com')) {
      platform = 'linkedin';
    } else if (domain.includes('marketo.com')) {
      platform = 'marketo';
    } else if (domain.includes('salesforce.com')) {
      platform = 'salesforce';
    }
    
    // Update storage
    chrome.storage.local.set({
      currentContext: {
        url: tab.url,
        domain: domain,
        platform: platform,
        timestamp: Date.now(),
      }
    });
  }
});
