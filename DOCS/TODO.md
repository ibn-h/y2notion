# TODO

## Not Started

- []Create Cloudflare turnstile overlay page
- []Make changes to header
- []Refactor dashboard UI

## In Progress

- []Write a design system document with the color scheme, typography and spacing & padding & radius (15m)
- [x]Write content for the homepage (30m)
- []Create an option to add more locations to 'save to Notion button' (20m)
- []Check every UI code and make sure it agrees with the design system

## Bugs

- Markdown previewer gets to big on smaller screens.
- Users needs to be able to add more locations if he has 1 or none possible options to save a Notion page.

## Ideas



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
- [x]Add a limit of 10 for the amount of summaries you can generate
- [x]Connect Stripe and create the premium tier product that allow for more then 10 requests
  - [x]Add account dashboard where you can manage your tier
- [x]Implement Cloudflare Turnstile for verifying API usage