import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Capabilities = lazy(() => import('./pages/Capabilities'));
const PastPerformance = lazy(() => import('./pages/PastPerformance'));
const CapabilityStatement = lazy(() => import('./pages/CapabilityStatement'));
const Contracts = lazy(() => import('./pages/Contracts'));
const Contact = lazy(() => import('./pages/Contact'));
const Teaming = lazy(() => import('./pages/Teaming'));
const News = lazy(() => import('./pages/News'));
const Careers = lazy(() => import('./pages/Careers'));

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-navy/20 border-t-gold rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/capabilities" element={<Capabilities />} />
            <Route path="/past-performance" element={<PastPerformance />} />
            <Route path="/capability-statement" element={<CapabilityStatement />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/teaming" element={<Teaming />} />
            <Route path="/news" element={<News />} />
            <Route path="/careers" element={<Careers />} />
          </Routes>
        </Suspense>
      </Layout>
    </>
  );
}
