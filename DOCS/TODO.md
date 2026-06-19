# TODO

## Not Started

- Make the Notion pages get saved to the location of the user's choice.
- Add a limit to the amount of requests a user can do per day. Also add a premium tier which will allow users to do unlimited amount of requests.
- Add Cloudflare Turnstile for verifying API uses.
- Add an authentication system and implement the premium tier for a certain price per month.
- Add important sections and pages to your website and make it actually look like a modern SaaS tool. Add the following: header, footer, Terms and conditions page, privacy policy, contact section and account dashboard.

## In Progress

- [] Create an authentication system.
  - []Save the Notion access_token to Clerk as metadata instead of cookies.

## Bugs

- Markdown previewer gets to big on smaller screens.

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
