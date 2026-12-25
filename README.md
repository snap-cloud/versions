# Snap! Versions

Earlier major versions of [Snap!](https://snap.berkeley.edu), served by
GitHub Pages at <https://versions.snap.berkeley.edu>.

These versions no longer receive fixes. They are kept on their own host,
away from snap.berkeley.edu, so that a flaw in an old editor can't reach
a signed-in user's account: this host shares no cookies with
snap.berkeley.edu and is not allowed to call the Snap! Cloud. Keep it
that way. Old versions here can't sign in or open cloud projects; they
can still open and save project files.

## What is here

| Path | What it is |
| --- | --- |
| `vNN/` | The last release of major version NN, copied from the Snap!Cloud server (`v4.0`, `v4` … `v11`) |
| `index.html` | Sends `/` to the list of versions, <https://snap.berkeley.edu/versions> |
| `dev/` | Sends `/dev/…` to <https://snap.berkeley.edu/versions/dev/> |
| `previous/` | Sends `/previous/…` to the newest `vNN/` |
| `v12/` | The current version is not kept here: sends `/v12/…` to <https://snap.berkeley.edu/snap/> |
| `404.html` | Does the same for deeper paths, sends a version newer than any here to <https://snap.berkeley.edu/snap/>, and sends a missing PDF to <https://docs.snap.berkeley.edu/> |
| `redirect.js` | The redirect rules used by all of the above |

The list of versions is a page in
[snapCloud](https://github.com/snap-cloud/snapCloud)
(`views/static/versions.etlua`), not in this repo.
`snap.berkeley.edu/versions/vNN/…` redirects here
(`nginx.conf.d/snap-ide.conf` in snapCloud).

The copies are as they were on the server, with these files removed to
keep the site well under the GitHub Pages limit of 1 GB. None of them is
loaded by the editor:

- the `.gz` files;
- the manual's sources: `help/SnapManual.docx`, `help/manual-LaTeX/`,
  `help/sources/`, `help/snap-manual-meta.workflow/` and the like;
- developer documents: `docs/`, `utilities/`, `HISTORY.md`, `API.md`,
  `CONTRIBUTING.md` and so on (`README.md` and `LICENSE` are kept);
- `help/SnapManual.pdf` in v8 and later. A request for any PDF that is
  not here goes to <https://docs.snap.berkeley.edu/>, so the "Reference
  manual" menu item still leads to the manual.

`v4/src/cloud.js` has a one-line change made on the server in October
2026. `v6` was `v6.9` on the server; `/v6.9/` redirects to it.

## After a new major version of Snap!

`XX` is the major version that just stopped being current.

1. Delete the `vXX/` folder, which until now only held two redirect
   pages, and add the last `XX` release from the GitHub release zip:

   ```bash
   rm -r vXX
   curl -L -o vXX.zip https://github.com/jmoenig/Snap/archive/refs/tags/vXX.Y.Z.zip
   unzip -q vXX.zip            # creates Snap-XX.Y.Z/
   mv Snap-XX.Y.Z vXX && rm vXX.zip
   cd vXX && rm -rf docs utilities DEVLOG.md HISTORY.md .gitignore \
       help/SnapManual.* help/manual-LaTeX help/sources \
       help/snap-manual-meta.workflow help/*.ald help/*.sequ && cd ..
   ```

2. Set `NEWEST` in `redirect.js` to `XX`, and update the two `/vNN/`
   links in `previous/index.html` and `previous/snap.html`.

3. Make the redirect pages for the new current version, `YY`:

   ```bash
   mkdir vYY && git show HEAD:vXX/index.html > vYY/index.html \
       && git show HEAD:vXX/snap.html > vYY/snap.html
   ```

4. Commit and push. GitHub rejects files over 100 MB.

5. Update snapCloud: see "After a new major version of Snap!" in its
   `docs/DEPLOYMENT.md`.
