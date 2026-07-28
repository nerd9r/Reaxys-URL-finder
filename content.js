(() => {
  'use strict';

  const DOI_PREFIX = 'https://doi.org/';
  const FULL_TEXT_SELECTOR = 'a[data-tracking-action="full text"]';
  // Per the DOI Handbook: registrar code (10.NNNN+), slash, then any non-whitespace.
  // Validation hardens against malformed/injected values; doi.org resolves only real DOIs anyway.
  const DOI_RE = /^10\.\d{4,}\/\S+$/;

  function extractDoi(anchor) {
    let raw = anchor.getAttribute('data-doi');
    if (!raw || !raw.trim()) {
      const href = anchor.getAttribute('href');
      if (href) {
        try {
          const url = new URL(href, window.location.href);
          raw = url.searchParams.get('doi');
        } catch (_) {}
      }
    }
    if (!raw) return null;
    const doi = raw.trim().replace(/\s+/g, '');
    return DOI_RE.test(doi) ? doi : null;
  }

  function isFullTextLink(el) {
    return !!el && el.tagName === 'A' && el.getAttribute('data-tracking-action') === 'full text';
  }

  function rewriteLink(anchor) {
    if (!isFullTextLink(anchor)) return;
    const doi = extractDoi(anchor);
    if (!doi) return;
    const newHref = DOI_PREFIX + doi;
    if (anchor.getAttribute('href') === newHref) return;
    anchor.setAttribute('href', newHref);
    // Reaxys's delegated click handler navigates via data-tracking-doc-link when present,
    // so rewrite it too — otherwise it would still send the browser to the catalog URL.
    anchor.setAttribute('data-tracking-doc-link', newHref);
    anchor.setAttribute('target', '_blank');
    anchor.setAttribute('rel', 'noopener noreferrer');
  }

  function processNode(root) {
    if (!root || root.nodeType !== Node.ELEMENT_NODE) return;
    if (isFullTextLink(root)) rewriteLink(root);
    if (root.querySelectorAll) {
      root.querySelectorAll(FULL_TEXT_SELECTOR).forEach(rewriteLink);
    }
  }

  function handleClick(e) {
    const target = e.target;
    if (!target || !target.closest) return;
    const anchor = target.closest(FULL_TEXT_SELECTOR);
    if (!anchor) return;
    const doi = extractDoi(anchor);
    if (!doi) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    window.open(DOI_PREFIX + doi, '_blank', 'noopener,noreferrer');
  }

  document.addEventListener('click', handleClick, true);

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') {
        for (const node of m.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) processNode(node);
        }
      } else if (m.type === 'attributes' && m.target && m.target.tagName === 'A') {
        if (m.target.getAttribute('data-tracking-action') === 'full text') {
          rewriteLink(m.target);
        }
      }
    }
  });

  function start() {
    processNode(document.documentElement);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href', 'data-doi', 'data-tracking-action']
    });
  }

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  }
})();
