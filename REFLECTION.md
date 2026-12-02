# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Ans:With plain DOM code, I give the browser step-by-step instructions to change the page. In React, I describe what the page should look like, and React updates it when the data changes.

2. Why must a component name start with a capital letter?
   Ans:React uses capital letters to recognize components. If a name starts with a lowercase letter, React treats it as a regular HTML tag.

3. What does a fragment <>...</> do, and why not just use a <div>?
   Ans:A fragment groups several elements so a component can return them together, without adding an extra element to the page. A <div> would add another element to the HTML, even if we only needed it for grouping.
4. Name one benefit of splitting the UI into small components.
   Ans:Small components make the code easier to understand and update. They can also be reused in different parts of the app.

# Week 6 reflection

### 1. What happens when I place an order

When I click **Place order**, `CheckoutForm` validates the form and calls `CartPage`’s `handlePlaceOrder` function. That function calls `placeOrders` in `orders.js`, which saves the order to Firestore, creating one order for each vendor in the cart. After the save succeeds, `clearCart` empties the cart and the app navigates to `/orders`. `useMyOrders` listens for changes with Firestore’s `onSnapshot`, so `OrdersPage` displays the new order when Firestore sends the update. I don’t call `setOrders` because the snapshot listener supplies the orders.

### 2. Why orders are stored in a top-level collection

I use a top-level `orders` collection so the app can query a student’s orders by `studentUid`, across all vendors. Each order stores the vendor name and item names and prices as they were when the order was placed. This lets the order page show a useful history even if a vendor later changes or removes a menu item. It also means the app doesn’t need to fetch each vendor’s menu again just to display an old order.

### 3. Where my order notes are stored

My personal feature is **order notes per item**. Each note is saved inside the matching item in the order document’s `items` array at `orders/{orderId}`. In `OrdersPage.jsx`, this line reads the saved note:

const note = item.note ?? item.item?.note ?? ''

Then the page displays it under the item as “Special instructions.

### Bug I fixed today

When I tried to change an order’s pickup time, the app showed an error. The cause was that updateDoc was missing from the Firestore imports in orders.js, so the function couldn’t run. I added the import and tried again, but Firestore then rejected the update because the rules didn’t allow students to edit their orders. I updated the rules to allow the owner to change only the pickup time while the order status is Received.

### Instead of deleting, keep a record: make Cancel set status: 'Cancelled' with updateDoc and hide cancelled orders. Which is better for the shop, delete or soft-cancel?

Soft-cancelling is better for the shop because it keeps a record of the order and its cancellation. Deleting removes that history, which could make it harder to review or resolve order issues.

# week 7 reflection
### 1. Copy one rule from your firestore.rules and explain it line by line: who is allowed, and which condition stops everyone else.
allow write: if isAdmin()
  || (
    signedIn()
    && vendorOwner(vendorId) == request.auth.uid
  );
This rule controls who can create, edit, or delete a menu item. The first condition allows an admin to make those changes. The second allows a signed-in user when their UID matches the shop’s ownerUid. A student who is neither an admin nor that shop’s owner is denied.

### 2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

Anyone can read menu items, but only an admin or the shop owner can write them. An approved vendor can be read by anyone, while admins and the shop’s owner can also read it; users can create their own pending vendor application, and admins can manage vendor documents. Users can read their own profile, while admins can read all profiles; users cannot change their own role. Students can read their own orders, and the relevant vendor owner or an admin can also read them. Students can create their own orders, vendors can move their orders to the next status, and students can change the pickup time or cancel only their own Received order within five minutes.

### 3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding a button only changes what the React page displays. A student could still try to send a Firestore request through the browser console or another client. Firestore Security Rules check the request on the database side, including the signed-in user’s UID and the shop’s owner UID. The rules deny the price change unless the user is an admin or the shop owner.


# week 8 reflection

### 1. My tests

I wrote tests for checkout validation, MenuItemCard, ProtectedRoute, and my order-notes feature. The validation tests check valid and missing form data, plus pickup-time limits; they would catch incorrect validation rules. The MenuItemCard tests check the item name, formatted price, add callback, and sold-out button; they would catch display or interaction bugs. The ProtectedRoute tests check that guests cannot access protected pages and signed-in users can. My feature tests check that notes are trimmed, spaces-only notes become empty, and long notes are preserved.

### 2. My deployment

I used firebase login and firebase init hosting to connect the app to my Firebase project. I configured Hosting to use Vite’s dist folder, added the single-page-app rewrite for routes such as /orders, and included src/firestore.rules in firebase.json. I added a deploy script that runs npm run build followed by firebase deploy. The live URL listed in my README is https://campuseats-2411147.web.app. Firebase initially set the Hosting folder to public, so I changed it to dist, where Vite creates the production build.

### 3. One decision I would change

One decision I would change is keeping the cart and feature logic together for too long in CartProvider. As I added per-user notes and performance improvements, the provider became harder to understand and test. I would move pure logic into features.js earlier and have the React and Firebase code call those helpers. That would make each feature easier to test and reduce the chance of changing cart behavior when updating notes.