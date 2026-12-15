live URL  https://campuseats-2411147.web.app

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Vendor Credits

Vendors 3–4 from matric number 2410829; Vendor 5 from 2417377; Vendor 6 from 2414121.

Firebase project ID: campuseats-2411147

## Offline fallback page

The service worker caches `/offline.html` during installation. For page requests it first tries the network, then returns the cached `index.html` app shell so the single-page app and React Router can load routes such as `/orders`. It shows the custom offline page only if both the network request and cached app shell fail. CampusEats rarely needs this page because its app shell is cached and can render the interface offline; current Firestore menus and orders still need an internet connection.
