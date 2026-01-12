// Content Script - Runs on LinkedIn, Marketo, Salesforce pages
console.log('Mojo Content Script Loaded');

// Detect current page context
function detectPageContext() {
  const url = window.location.href;
  const domain = window.location.hostname;
  
  let platform = 'idle';
  
  if (domain.includes('linkedin.com')) {
    platform = 'linkedin';
  } else if (domain.includes('marketo.com')) {
    platform = 'marketo';
  } else if (domain.includes('salesforce.com')) {
    platform = 'salesforce';
  }
  
  // Send context to background script
  chrome.runtime.sendMessage({
    type: 'PAGE_CONTEXT',
    url: url,
    domain: domain,
    platform: platform,
  }, (response) => {
    if (chrome.runtime.lastError) {
      console.error('Error sending context:', chrome.runtime.lastError);
    } else {
      console.log('Context sent successfully:', platform);
    }
  });
}

// Run detection on load
detectPageContext();

// Re-run detection on URL changes (for SPAs)
let lastUrl = location.href;
new MutationObserver(() => {
  const currentUrl = location.href;
  if (currentUrl !== lastUrl) {
    lastUrl = currentUrl;
    detectPageContext();
  }
}).observe(document, { subtree: true, childList: true });

// Listen for messages from side panel
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_PAGE_CONTEXT') {
    detectPageContext();
    sendResponse({ success: true });
  }
});
