# TODO

## Not Started

- Redesign Cloudflare Turnstile component so it covers the whole page, because currently it ruins the UI.



## In Progress

- [x]Add a limit of 10 for the amount of summaries you can generate
- [x]Connect Stripe and create the premium tier product that allow for more then 10 requests
  - [x]Add account dashboard where you can manage your tier
- [x]Implement Cloudflare Turnstile for verifying API usage
- []Design homepage and make it look like a real SaaS
  - []Add new components: header, footer
  - []Write copy for the homepage
  - []Add new pages: TAC, privacy, contact

## Bugs

- Markdown previewer gets to big on smaller screens.
- Users needs to be able to add more locations if he has 1 or none possible options to save a Notion page.

## Ideas

- Don't summarize a URL when there is already a summary available in the database

## Done

- [x]Make youtube-to-markdown route
  - [x]Make transcript function
  - [x]Make groq summarizer function
- [x]Show summary in frontend
- [x]Add functionality to save summary to Notion
  - [x]Bring user to authorization page to get permission to create a page
  - [x]Create page on user's Notion workspace.
- [x]Create a design system where you determine the color scheme and typography
- [x]Improve the UI of the homepage
- [x]Add functionality to copy button
- [x]Add an popup for handling errors
- [x]Add a load UI state for when video is getting summarized
- [x] Give user the option to choose where the Notion page summary should get saved before creating it.
- [x] Create an authentication system.
  - [x]Save the Notion access_token to Clerk as metadata instead of cookies.
- [x]Add caching with local storage and a database.
  - [x]Setup database with Supabase
