import { createRoot } from 'react-dom/client';
import { useState, useEffect } from 'react';

// The long path simulates real-world module federation paths like:
// @verkada/standalone-runtime-internal/login/index
// @verkada/login/standalone-entries/routes
const LONG_PATH = './routes/very-long-deeply-nested-path-that-simulates-real-world-module-federation-paths';

// Dynamically import all route modules at once
// This triggers lazy compilation for all 50 modules simultaneously,
// causing the URI to exceed server limits (414 URI Too Long)
//
// With Rspack 1.7's default lazyCompilation enabled, each dynamic import
// is tracked via EventSource URL parameters. When 50+ modules with long
// paths are triggered at once, the URL can exceed ~8KB browser/server limits.
const routeImports = [
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-01`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-02`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-03`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-04`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-05`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-06`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-07`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-08`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-09`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-10`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-11`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-12`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-13`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-14`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-15`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-16`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-17`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-18`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-19`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-20`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-21`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-22`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-23`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-24`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-25`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-26`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-27`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-28`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-29`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-30`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-31`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-32`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-33`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-34`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-35`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-36`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-37`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-38`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-39`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-40`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-41`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-42`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-43`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-44`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-45`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-46`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-47`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-48`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-49`),
  () => import(`${LONG_PATH}/route-component-with-extremely-long-name-50`),
];

function App() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load all routes simultaneously - this triggers the URI Too Long error
    Promise.all(routeImports.map((importFn) => importFn()))
      .then((modules) => {
        setRoutes(modules.map((m) => m.default));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading routes...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Rspack Lazy Compilation URI Too Long Repro</h1>
      <p>Loaded {routes.length} routes</p>
      {routes.map((Route, i) => (
        <Route key={i} />
      ))}
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
