# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2

- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3

- Tool(s):Gemini
- What I asked for:Help with loading vendors from JSON and building the cart and checkout.
- What I kept, changed or rejected, and why: I kept Gemini’s examples for loading the vendor menu and checking the checkout form. I changed the code to match the components in my app.
- One thing the AI got wrong and how I fixed it:It counted each cart line as one item, even when the quantity was higher. I fixed the cart count to add up the quantity of every item.

## Week 4

- Tool(s): Gemini
- What I asked for: Help setting up the Week 4 features in my CampusEats app, including custom hooks for vendors and cart data, sharing the cart with context, and connecting the pages through navigation.
- What I kept, changed or rejected, and why: I used the suggested page and navigation code as a guide. I changed parts to fit my project, such as the file imports and how the pages access the cart.
- One thing the AI got wrong and how I fixed it: The AI first gave me a CartPage that expected the cart data as props, but my app was using cart context. I updated the page to get the cart and its functions from useCart().

## Week 5

- Tool(s):Gemini
- What I asked for: Help adding Firebase authentication, protected pages, and a personal feature: per-item order notes that require an account.
- What I kept, changed or rejected, and why:I used the authentication and order-note examples, then adjusted them to fit my existing routes and cart. I made notes save for each signed-in user and showed guests a login link instead of the note field.
- One thing the AI got wrong and how I fixed it:The first route setup protected the cart, so guests couldn’t reach the cart to see the “Log in to add notes” message. I moved the cart route outside ProtectedRoute and kept checkout and order history restricted to signed-in users.

## Week 6

- Tool(s):Gemini
- What I asked for: Help connecting the vendor and order data to Firestore, displaying live order updates, and adding pickup-time changes and order cancellation
- What I kept, changed or rejected, and why: I used the Firestore subscription and order-action examples, then matched the collection names and fields to my project, including studentUid, vendorName, and each item’s note.
- One thing the AI got wrong and how I fixed it:The pickup-time update initially failed because updateDoc was missing from the Firestore imports. After adding it, Firestore rules also needed to allow the signed-in owner to update the pickup time or cancel an order while its status was Received.

## Week 7

- Tool(s):Gemini
- What I asked for:Help with Week 7 role-based access, including the user roles, protected routes, vendor dashboard, and Firestore security rules.
- What I kept, changed or rejected, and why:I used the guidance that matched the lab requirements and my existing Firebase data. I checked the routes and rules against my app so students, vendors, and admins had the right access.
- One thing the AI got wrong and how I fixed it:The AI first suggested broad write access for signed-in users. I compared it with the Week 7 rules and restricted menu writes to the vendor owner or an admin.

## Week 8

- Tool(s):Gemini, React DevTools Profiler, Vitest, and Firebase CLI.
- What I asked for:Help improving rendering, lazy-loading the dashboard and admin pages, setting up tests, and completing the Week 8 step for my order-notes feature.
- What I kept, changed or rejected, and why:I used useCallback and useMemo, lazy-loaded the dashboard, admin, and seed pages, and added a pure function to trim order notes before saving them with order items. My tests passed, including cases for spaces-only and long notes.
- One thing the AI got wrong and how I fixed it:Changing the checkout opening time from 07:00 to 09:00 would not fail the original tests because none checked a valid time before 09:00. I added an 08:00 test, confirmed it failed with the incorrect limit, then restored 07:00 and reran the passing tests.

## Week 9
- Tool(s): Gemini
- What I asked for: I asked Gemini to help me add an offline page to CampusEats and update my service worker so it could cache the page.
- What I kept, changed or rejected, and why: I kept the offline fallback because it gives users a clear message when the app shell cannot load. The service worker tries the network first, then the cached app shell, and finally offline.html. Since CampusEats is a single-page app, the cached shell can usually open the app and let React Router display pages such as the vendor list or orders page, so users will rarely see the separate offline page. Firestore menus and orders still need an internet connection.
- One thing the AI got wrong and how I fixed it: Gemini’s code needed to fit the service worker I already had, including its cache setup. I checked the suggested changes against my existing code and updated the cache version so the browser could install the new worker and store offline.html.