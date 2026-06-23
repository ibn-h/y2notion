## Y2Notion testing checklist

- [x] User can paste a valid YouTube URL, pass Turnstile verification, and receive a markdown summary with a loading state.
- [x] User can sign in and create an account via Clerk.
- [x] Invalid or unsupported YouTube URLs show a clear error toast instead of failing silently.
- [x] User can copy the generated markdown summary to the clipboard with the copy button.
- [x] Cached summaries reload from `/summary?v=<videoId>` or localStorage without calling the API again.
- [x] User can connect their Notion workspace via OAuth and the dashboard shows "Connected".
- [ ] Signed-in user can pick a Notion page or database and save the summary there successfully.
- [ ] Unsigned-in user clicking "Save to Notion" is prompted to sign in, then redirected to Notion authorization.