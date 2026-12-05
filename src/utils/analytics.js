const SECTION_TITLES = {
  home: 'Home — M. Hashir',
  about: 'About Me — M. Hashir',
  resume: 'Resume — M. Hashir',
  portfolio: 'Portfolio — M. Hashir',
  contact: 'Contact — M. Hashir',
};

export function trackPageView(sectionId) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_title: SECTION_TITLES[sectionId] || 'M. Hashir',
    page_path: `/#${sectionId}`,
    page_location: window.location.href,
  });
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}
