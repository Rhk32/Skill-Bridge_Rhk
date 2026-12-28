// The empty frame of the web labs. The lab sends it one page, written by the learner, and it becomes that page.
// The server gives this address its own rules: a sandbox without cookies or connections (services/page-security.mjs).
addEventListener('message', e => {
    if (parent === window || e.source !== parent || typeof e.data?.page !== 'string') return;
    document.open(); document.write(e.data.page); document.close();
});
