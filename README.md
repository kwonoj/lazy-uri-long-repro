# Rspack Lazy Compilation URI Too Long Reproduction

This is a minimal reproduction case for the "URI Too Long" (414) error that occurs with Rspack 1.7's lazy compilation feature.

## Issue Description

Rspack 1.7 enables lazy compilation by default for dynamically imported modules. The lazy compilation feature uses EventSource to establish server connections, passing triggered module identifiers through URL query parameters.

When many modules are triggered simultaneously (e.g., on initial page load with many dynamic imports), the URL can exceed browser/server limits (~8KB), resulting in:
- `414 URI Too Long` HTTP errors
- Console errors about URL being too long
- Failed module loading

This is particularly problematic in applications using:
- Module Federation with many exposed modules
- React Router with many lazy-loaded routes
- Applications with deeply nested paths

## Related Issue

This reproduces issue: https://github.com/web-infra-dev/rspack/issues/9829

## Reproduction Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:8082 in your browser

4. Check the browser console and network tab for "URI Too Long" errors

## Expected Behavior

All 50 modules should load without URL length errors.

## Actual Behavior

The lazy compilation EventSource URL exceeds browser limits, causing:
- Network requests failing with 414 status
- Console errors about URL length
- Modules failing to load

## Workaround

Disable lazy compilation in `rspack.config.js`:

```js
module.exports = {
  // ...
  lazyCompilation: false,
};
```

## Environment

- Rspack: 1.7.1
- Node: 18+
- OS: macOS/Linux/Windows

## Root Cause

The implementation passes "triggered module identifier" data through URL query parameters rather than using the request body. When numerous modules require compilation simultaneously, URLs have practical length limitations imposed by browsers and servers.

The issue is exacerbated by:
- Long module paths (e.g., deeply nested directories)
- Large numbers of dynamic imports triggered at once
- Module Federation with many exposed entry points
