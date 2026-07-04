# TODO

## Not Started

- [x] Update Notion oAuth URLS to production
- [] Fix getSiteUrl() method in lib/seo/site.ts 
- [] Fix OAuth returning error page after cancelling
- [] Improve UI of header and hero on mobile
- [] Add icons
- [] Redirect user back to summary after Notion auth (**UX**) 
  
## In Progress

- [x] Create README.md file and make GitHub repo public
  
## Done

- [x] Make youtube-to-markdown route
  - [x] Make transcript function
  - [x] Make groq summarizer function
- [x] Show summary in frontend
- [x] Add functionality to save summary to Notion
  - [x] Bring user to authorization page to get permission to create a page
  - [x] Create page on user's Notion workspace.
- [x] Create a design system where you determine the color scheme and typography
- [x] Improve the UI of the homepage
- [x] Add functionality to copy button
- [x] Add an popup for handling errors
- [x] Add a load UI state for when video is getting summarized
- [x] Give user the option to choose where the Notion page summary should get saved before creating it.
- [x] Create an authentication system.
  - [x] Save the Notion access_token to Clerk as metadata instead of cookies.
- [x] Add caching with local storage and a database.
  - [x] Setup database with Supabase
- [x] Add a limit of 10 for the amount of summaries you can generate
- [x] Connect Stripe and create the premium tier product that allow for more then 10 requests
  - [x] Add account dashboard where you can manage your tier
- [x] Implement Cloudflare Turnstile for verifying API usage
- [x] Write a design system document with the color scheme, typography and spacing & padding & radius (15m)
- [x] Write content for the homepage (30m)
- [x] Check every UI code and make sure it agrees with the design system
- [x] Make changes to header
- [x] Create Cloudflare turnstile overlay page
- [x] Create an option to add more locations to 'save to Notion button' (20m)
- [x] Create privacy policy page
- [x] Add contact section to footer
- [x] Refactor dashboard UI & marketing UI
- [x] Ask AI for feedback on UI
- [x] Run security security check with AI
- [x] Ask AI for general feedback on codebase and make important changes
- [x] Fix bugs
- [x] Improve color contrast
- [x] Add feature flag for stripe payments & premium tier
- [x] Add lib/constants.ts and add FREE_TIER_LIMIT variable
- [x] Add Notion connected state to dashboard
- [x] Add SEO essentials
- [x] Fix auth-status route
- [x] Fix saving to notion
- [x] Test every functionality of the application with a checklist  
- [x] Redirect user to summary page after Notion OAuth
- [x] Replace transcript plus with supadata
- [x] Fix RLS in Supabase
- [x] Make Cloudflare work in production