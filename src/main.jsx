import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import routes from './routes.json';
import './runtime.css';

const animationBundle = '/_external/framerusercontent.com/sites/pVRJiNUjiNvuVayu9mQSr/script_main.D7avx7fs.mjs';

function SiteRuntime() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    function navigate(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, window.location.href);
      const route = url.pathname.replace(/\/$/, '') || '/';
      if (url.origin !== window.location.origin || !Object.hasOwn(routes, route) || url.pathname === window.location.pathname) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.assign(url.href);
    }
    window.addEventListener('click', navigate, true);
    // The archived React components hydrate the page and drive its motion effects.
    const script = document.createElement('script');
    script.type = 'module';
    script.async = true;
    script.dataset.framerBundle = 'main';
    script.src = animationBundle;
    script.onerror = () => setFailed(true);
    document.body.appendChild(script);
    return () => {
      window.removeEventListener('click', navigate, true);
      script.remove();
    };
  }, []);
  return failed ? <p role="alert" className="runtime-error">Unable to load page interactions. Please refresh.</p> : null;
}

createRoot(document.getElementById('palazzo-runtime')).render(<SiteRuntime />);
