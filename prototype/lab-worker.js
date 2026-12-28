// Runs the learner's JavaScript of the code labs away from the page. The server lets this file run text as code, and nothing else
// on the platform (services/page-security.mjs); it cannot reach the page, the account or any website.
importScripts('lab-core.js');
onmessage = async e => postMessage(await LabCore.runTests(e.data.source, e.data.fn, e.data.tests));
