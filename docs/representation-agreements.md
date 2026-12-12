# Representation agreements

Staff upload a Representation Agreement PDF on a customer portal. The customer reads it and signs it on `/portal/<token>`. The site does not email or text the customer when a file is uploaded or signed. Send the portal link yourself.

## What is stored

The unsigned PDF and the signed PDF are private Blob objects (`access: "private"`), the same store as selection photos (`JOBBER_BLOB_READ_WRITE_TOKEN`). Local development without that token writes the files under `.data/uploads`. Download links are `/api/admin/agreements/<id>` for staff and `/api/portal/<token>/agreement` for the customer. Those routes check the session or the portal token and stream the bytes with `no-store` and `nosniff`. The private Blob URL is not shown in the page.

A portal has one agreement waiting for a signature, or one signed agreement. Uploading a new PDF voids the unsigned one. A signed agreement is not replaced.

Signing checks that the portal link is published and unexpired, that the customer accepted the ESIGN Act and Texas UETA consent, and that the stored PDF still matches its SHA-256 hash. The signed file gets the signature on the last page and an Electronic Signature & Audit Certificate page. The database row is marked signed only after that file is stored.

## Google Drive archive (optional)

Signing works with no Drive setup. To copy each signed PDF into a folder, set both of these on the server:

- `GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON` — the service account key JSON.
- `GOOGLE_DRIVE_AGREEMENTS_FOLDER_ID` — the folder id from the Drive URL (`https://drive.google.com/drive/folders/<id>`).

Share that folder with the service account's email address as a Content manager. The upload uses the Drive scope `https://www.googleapis.com/auth/drive` so it can add a file to a folder the service account did not create.

If either variable is missing, the copy is skipped and signing still finishes. `driveFileId` and `driveSyncedAt` stay empty until a copy succeeds. A Drive error does not undo the signature.
