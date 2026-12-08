import { useEffect, useState } from 'react';
import orangeLogo from '../images/Orangelogo.webp';
import './App.css';

const legacyPages = import.meta.glob('./legacy/*.jsx');
const routeAliases = {
  '/index-4-singe': '/index-4-single',
  '/shop-details': '/shop-product-details',
};

function cleanPathname(pathname) {
  const cleanedPathname = pathname.replace(/\.html?$/i, '');
  const normalizedPathname = cleanedPathname === '/index' || !cleanedPathname ? '/' : cleanedPathname;
  const slug = normalizedPathname.split('/').filter(Boolean).pop();
  const canonicalPathname = slug?.startsWith('page-')
    ? normalizedPathname.replace(/page-([^/]+)(\/?)$/, '$1$2')
    : normalizedPathname;
  return routeAliases[canonicalPathname] ?? canonicalPathname;
}

function getPageLoader(pathname) {
  const slug = pathname.split('/').filter(Boolean).pop() || 'index';
  const filename = slug === 'index-4-single' ? 'index-4-singe' : slug;
  return legacyPages[`./legacy/${filename}.jsx`]
    ?? legacyPages[`./legacy/page-${filename}.jsx`]
    ?? legacyPages['./legacy/page-404.jsx'];
}

function loadScript(script) {
  return new Promise((resolve, reject) => {
    const element = document.createElement('script');
    element.dataset.legacyPageScript = 'true';
    if (script.src) {
      element.src = new URL(script.src, window.location.origin).href;
      element.onload = resolve;
      element.onerror = () => reject(new Error(`Unable to load ${script.src}`));
    } else {
      element.textContent = script.code;
      resolve();
    }
    document.body.appendChild(element);
  });
}

function orderedScripts(pageScripts) {
  const scripts = [...pageScripts];
  const animationScriptIndex = scripts.findIndex((script) => script.src?.includes('slick-animation'));
  const slickScriptIndex = scripts.findIndex((script) => script.src?.endsWith('/slick.min.js'));
  if (animationScriptIndex > slickScriptIndex && slickScriptIndex !== -1) {
    scripts.splice(slickScriptIndex, 0, scripts.splice(animationScriptIndex, 1)[0]);
  }
  return scripts;
}

export default function App() {
  const [page, setPage] = useState(null);
  const [pageLoadError, setPageLoadError] = useState('');
  const [scriptError, setScriptError] = useState('');

  useEffect(() => {
    let active = true;
    let pageDisplayTimer;
    const loadingStartedAt = performance.timeOrigin;
    const pathname = cleanPathname(window.location.pathname);
    if (pathname !== window.location.pathname) {
      window.history.replaceState(
        null,
        '',
        `${pathname}${window.location.search}${window.location.hash}`,
      );
    }
    const loadPage = getPageLoader(pathname);

    if (!loadPage) {
      setPageLoadError(`No page component is available for ${window.location.pathname}`);
      return () => {
        active = false;
      };
    }

    loadPage()
      .then((pageModule) => {
        const remainingLoadingTime = Math.max(1000 - (Date.now() - loadingStartedAt), 0);
        pageDisplayTimer = window.setTimeout(() => {
          if (active) setPage(pageModule);
        }, remainingLoadingTime);
      })
      .catch((error) => {
        if (active) setPageLoadError(`Unable to load page: ${error.message}`);
      });

    return () => {
      active = false;
      window.clearTimeout(pageDisplayTimer);
    };
  }, []);

  useEffect(() => {
    if (!page) return undefined;
    document.title = page.pageTitle || 'WebNex — Web Development & Digital Marketing';
    document.documentElement.dir = page.pageDirection || 'ltr';
    document.documentElement.className = page.htmlClassName || '';
    document.body.className = page.bodyClassName || '';
    setScriptError('');

    const stylesheetElements = page.pageStylesheets
      .filter((href) => !href.includes('bootstrap.min.css')
        && !href.includes('slick.css')
        && !href.includes('slick-theme.css')
        && !href.endsWith('style.css'))
      .map((href) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = new URL(href, window.location.origin).href;
        link.dataset.legacyPageStyle = 'true';
        document.head.appendChild(link);
        return link;
      });

    let active = true;
    async function initializePageScripts() {
      const failures = [];
      for (const script of orderedScripts(page.pageScripts)) {
        if (!active) return;
        try {
          await loadScript(script);
        } catch (error) {
          failures.push(error.message);
        }
      }
      if (!active) return;
      window.dispatchEvent(new Event('load'));
      if (failures.length) setScriptError(failures.join('; '));
    }
    initializePageScripts();

    return () => {
      active = false;
      stylesheetElements.forEach((element) => element.remove());
      document.querySelectorAll('[data-legacy-page-script]').forEach((element) => element.remove());
    };
  }, [page]);

  if (pageLoadError) {
    return <main className="legacy-load-error" role="alert">{pageLoadError}</main>;
  }
  if (!page) {
    return (
      <main className="legacy-loading" role="status" aria-label="Loading WebNex">
        <span className="legacy-loading-spinner">
          <img src={orangeLogo} alt="" />
        </span>
      </main>
    );
  }

  const PageComponent = page.default;
  return (
    <>
      {scriptError && (
        <div className="legacy-load-error" role="alert">
          Some page interactions could not be initialized: {scriptError}
        </div>
      )}
      <div className="legacy-page"><PageComponent /></div>
    </>
  );
}
