# How this works

There are 2 main parts of the app:

1. renderer: this is the HTML/Javascript-based UI rendered within the Electron container. This runs Vue.js, a React-like Javascript framework for rendering front-end.
2. main: includes the main app (written in Electron). Handles keyboard shortcuts, brings up the UI and overlays.

Note that these 2 both depend on each other, and one cannot run without the other.

# How to develop

The most up-to-date instructions can always be derived from CI:

[.github/workflows/main.yml](https://github.com/Kvan7/exiled-exchange-2/blob/master/.github/workflows/main.yml)

Here's what that looks like as of 2023-12-03.

```shell
cd renderer
npm install
npm run make-index-files
npm run dev

# In a second shell
cd main
npm install
npm run dev
```

## Formatting

```shell
cd renderer
npm run format
```

# How to build

```shell
cd renderer
npm install
npm run make-index-files
npm run build

cd ../main
npm install
npm run build
# We want to sign with a distribution certificate to ensure other users can
# install without errors
CSC_NAME="Certificate name in Keychain" npm run package
```

# Local install (Windows, this fork)

```shell
cd main
npm run install-local
```

Builds the app as **Exiled Exchange 2 f. Dio**, installs it into
`%LOCALAPPDATA%\Programs\Exiled Exchange 2 f. Dio` with a Start menu shortcut,
registers it to start with Windows, and starts it. It uninstalls the official
"Exiled Exchange 2" if it's there (both would start with Windows and fight over the
hotkeys); settings in `%APPDATA%\exiled-exchange-2` are shared and kept. It also
installs a git `post-commit` hook: every commit on the `dio-ver` branch rebuilds and
reinstalls in the background (logs: `main/dist/local-install-hook.log`, and
`main/dist/local-install.log` for the install itself). A commit made while an install
is running makes it run once more when done.

To update, run **Update Exiled Exchange 2 f. Dio** from the Start menu (or double-click
`update-app.cmd`, or `npm run update-local` in `main`). It pulls the latest `dio-ver`
from GitHub (fast-forward only), reinstalls npm packages where `package.json` or
`package-lock.json` changed, then rebuilds, reinstalls and restarts the app. With
nothing new to pull it just reinstalls. If upstream's lockfile is out of sync,
`npm ci` falls back to `npm install --no-save`.

To take Kvan7's latest release, double-click `update-upstream.cmd` (or
`npm run update-upstream` in `main`). It pulls `dio-ver` from GitHub, fetches
`upstream/master` (his releases) and merges it into `dio-ver` (needs a clean working tree), reinstalls
npm packages where they changed, rebuilds, reinstalls and restarts the app, then pushes
`dio-ver`. If the merge has conflicts it aborts it, changes nothing and lists the
files: merge by hand with `git merge upstream/master`. If the build fails, the merge stays
a local, unpushed commit. To also take unreleased work, set `UPSTREAM_BRANCH` in
`main/build/local-install.mjs` to `dev`.

Installing from a Claude Code session in the Claude desktop app doesn't work: its
commands run isolated, so files and registry entries they write outside the repo are
invisible to Windows. So an install or update run normally also registers an on-demand
scheduled task, "Auto-update Exiled Exchange 2 f. Dio" (runs `main/build/auto-update.cmd`
hidden, logs to `main/dist/local-install.log`). From Claude Code, the script (and the
post-commit hook after Claude's commits) only starts that task, which installs in your
Windows session. Until the task exists, run `update-app.cmd` once. `--force` installs
from Claude Code anyway; `--build-only` only builds `main/dist/win-unpacked`.

`npm run dev` in `main` closes the installed app first (they share hotkeys, config and
the single-instance lock) and starts it again when dev is stopped with Ctrl-C.

# How to release a build

1. Commit all changes
2. Bump version in `main/package.json`
3. `npm i` in renderer & main (update `package-lock.json` with new version)
4. `npm run build` in renderer & main
5. Stage & commit bumped version
6. `git push`
7. `git tag vX.X.X`
8. `git push origin vX.X.X`
9. Open release page, create release with tag & title as text of tag & save as draft

# How to build yourself

```shell
sh testUpdate.sh
```

Read the contents of `testUpdate.sh` to understand what it does. Running random scripts from the internet is not recommended so you really should read the code before running it.
