import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Home } from '@/pages/Home';

const DentalDemo = lazy(() =>
  import('@/pages/demos/DentalDemo').then((m) => ({ default: m.DentalDemo }))
);
const RestaurantDemo = lazy(() =>
  import('@/pages/demos/RestaurantDemo').then((m) => ({ default: m.RestaurantDemo }))
);
const RealEstateDemo = lazy(() =>
  import('@/pages/demos/RealEstateDemo').then((m) => ({ default: m.RealEstateDemo }))
);

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-ink-secondary">
      Loading demonstration...
    </div>
  );
}

export function AppRoutes() {
  return (
    <>
      <ScrollHandler />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demos/dental" element={<DentalDemo />} />
          <Route path="/demos/restaurant" element={<RestaurantDemo />} />
          <Route path="/demos/real-estate" element={<RealEstateDemo />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
