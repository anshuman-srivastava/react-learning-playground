# React learning playground

A small React learning playground for JSX, component composition, state, and filtering lists. Select a lesson, try the interactive examples, and edit `App.js` to experiment. This public version does not include course assignment documents.

**[Try the playground](https://anshuman-srivastava.github.io/react-learning-playground/)**

## Run locally

Install Node.js 22 or newer, then run these commands from the repository root:

```powershell
npm ci
npm start
```

Open the address printed by Parcel. Use `npm test` to run the filter tests and `npm run build` to create a production build in `dist`.

This is a client-side learning project; there is no server-side API or account system. A production build is a static artifact.

The `@lezer/lr` override keeps Parcel's JSON source-map parser compatible; check the build before updating it.

GitHub Actions builds and publishes the site to GitHub Pages when changes are pushed to `main`.

## License

Original project code is available under the [MIT License](LICENSE). Dependencies have their own licenses.

## Learning notes: Parcel
- Dev Build
- Local Server
- HMR = Hot Module Replacement
- File Watching Algorithm - written in C++
- Caching - Faster Builds
- Image Optimization
- Minification
- Bundling
- Compression
- Consistent Hashing
- Code Splitting
- Differential Bundling - support older browsers
- Diagnostic
- Error Handling
- HTTPs
- Tree Shaking - remove unused code
- Different dev and prod bundlers
