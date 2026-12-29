// Redirects for the paths on this site that are not a copy of Snap!.
// Loaded by index.html, 404.html and the pages in dev/ and previous/.
//
//   /              -> the list of versions on snap.berkeley.edu
//   /dev/...       -> the development version on snap.berkeley.edu
//   /previous/...  -> the newest version kept here
//   /v6.9/...      -> /v6/... (its old name on the server)
//   /vNN/...       -> the current version on snap.berkeley.edu, when NN is
//                     newer than anything kept here
//   /v4.0/         -> /v4.0/snap.html (that release has no index.html)
//   a missing .pdf -> the manual at docs.snap.berkeley.edu (the manual is
//                     not kept for v8 and later). Only 404.html gets here
//                     for a .pdf, so the PDFs that do exist are unaffected.
//
// The query string and the #fragment are kept, so links that open a
// project (snap.html#present:..., #open:...) still work.
(function () {
    'use strict';

    var MAIN = 'https://snap.berkeley.edu',
        DOCS = 'https://docs.snap.berkeley.edu/',
        // UPDATE with each major Snap! release: the newest version here.
        NEWEST = 11,
        ALIASES = {'v6.9': 'v6'},
        loc = window.location,
        parts = loc.pathname.split('/'),
        first = parts[1],
        rest = parts.slice(2).join('/') + loc.search + loc.hash,
        target;

    if (/\.pdf$/i.test(loc.pathname)) {
        target = DOCS;
    } else if (!first || first === 'index.html') {
        target = MAIN + '/versions';
    } else if (first === 'dev') {
        target = MAIN + '/versions/dev/' + rest;
    } else if (first === 'previous') {
        target = '/v' + NEWEST + '/' + rest;
    } else if (ALIASES.hasOwnProperty(first)) {
        target = '/' + ALIASES[first] + '/' + rest;
    } else if (first === 'v4.0' && !parts.slice(2).join('/')) {
        target = '/v4.0/snap.html' + loc.search + loc.hash;
    } else if (/^v\d+$/.test(first) && Number(first.slice(1)) > NEWEST) {
        target = MAIN + '/snap/' + rest;
    }

    if (target) {
        loc.replace(target);
    }
}());
