# Privacy Policy for "Reaxys Direct DOI Links"

Last updated: July 28, 2026

This privacy policy describes how the "Reaxys Direct DOI Links" browser extension (the "Extension") handles information. The Extension is distributed via the Chrome Web Store. By installing the Extension, you agree to the practices described in this policy.

## Summary

The Extension does **not** collect, store, transmit, or share any personal data or any other information about you or your browsing activity. The Extension has no access to any server operated by the developer and contains no analytics, advertising, or tracking code.

## How the Extension works

The Extension installs a content script that runs only on pages served from `reaxys.com`. When a Reaxys page loads, the Extension rewrites "Full Text" links on that page so that they point directly to `https://doi.org/<doi>` instead of to Reaxys's institutional catalog redirector. This is the only function the Extension performs.

All processing happens locally inside your browser, on the page you are already viewing.

## Information we do not collect

The Extension does **not**:

- collect, receive, or transmit personal information (such as name, email, or IP address);
- collect, receive, or transmit browsing history, search queries, or page content;
- read or store any data you enter into Reaxys or any other website;
- use cookies, local storage, sync storage, or any other persistent storage;
- make any network requests of its own (it only rewrites `href` attributes of existing links on the page, after which any navigation is performed by the browser itself);
- embed analytics, telemetry, crash reporting, or advertising SDKs;
- load any remote or third-party code.

## Permissions

The Extension requests **no** browser permissions (no `host_permissions`, no `storage`, no `tabs`, no `webRequest`, etc.). The only capability it uses is the content script declaration that allows its script to run on `reaxys.com` pages. This is required solely to rewrite the "Full Text" links on those pages.

## Third parties

When you click a rewritten "Full Text" link, your browser navigates to `https://doi.org/<doi>`, which resolves the DOI and redirects you to the publisher's website. The International DOI Foundation (which operates doi.org) and the publisher of the article are third parties not controlled by the Extension or the developer. Their handling of any information is governed by their own policies, not this one. The Extension itself does not send any data to doi.org or to publishers; it only changes the destination of links that were already on the Reaxys page.

## Data retention

Because the Extension does not collect any data, there is no data to retain or delete. Nothing is stored on your device or on any server belonging to the developer.

## Children's privacy

The Extension is not directed at children and does not knowingly collect any information from anyone, including children under 13.

## Changes to this policy

If the functionality of the Extension changes in a way that affects privacy, this policy will be updated and the "Last updated" date above will be revised. Any material changes will be reflected here before or at the time the updated Extension is published.

## Your choices

You may uninstall the Extension at any time via your browser's extension management page. Uninstalling removes the Extension entirely; there is no data to delete because the Extension never stored any.

## Contact

If you have questions about this privacy policy, please open an issue on the Extension's source code repository at the URL listed on the Extension's Chrome Web Store listing, or contact the developer at `1990nigl2023@gmail.com`.
