# Build worker notes

- Electron builds package Windows, macOS, and Linux installers.
- Capacitor builds generate Android project files and release APKs.
- Retry policies should be managed by queue metadata on the `builds` table.
- Signed output artifacts should be uploaded into the `builds` bucket.
