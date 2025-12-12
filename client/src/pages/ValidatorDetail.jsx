import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import validatorsData from '../data/validators.json';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ValidatorDetail() {
  const { id } = useParams();
  const validator = validatorsData[id];
  const contentRef = useRef(null);
   const navRefs = useRef([]);

   gsap.fromTo(navRefs.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', delay: 0.1 }
      );
  

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = contentRef.current;
    if (el) {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });

      return () => {
        gsap.killTweensOf(el);
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    }
  }, []);

  if (!validator) {
    return (
      <div className="min-h-screen p-8">
        <h2 className="text-2xl font-semibold mb-4">Validator Not Found</h2>
        <Link to="/hub" className="text-teal-600 underline">Back to Validators</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-aldrich bg-slate-50 p-8">
      {/* Header bar - same style as other pages */}
      <header className="mb-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 bg-black text-white px-4 py-2 rounded-full">
              <img src="/N.jpg" alt="Nebula" className="w-7 h-7" />
              <span className="font-semibold">NEBULA.AI</span>
            </div>
            <span className="ml-6 text-base">Validator Details</span>
          </div>
          <nav className="flex gap-32 text-lg mr-28 font-bold">
                      <Link
                        ref={el => navRefs.current[0] = el}
                        to="/"
                        className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                      >
                        HOME
                      </Link>
          
                      <Link
                        ref={el => navRefs.current[1] = el}
                        to="/hub"
                        className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                      >
                        HUB
                      </Link>
          
                      <Link
                        ref={el => navRefs.current[2] = el}
                        to="#"
                        className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                      >
                        DOCS
                      </Link>
                    </nav>
        </div>
      </header>

      <main ref={contentRef} className="max-w-5xl mx-auto bg-white rounded-lg p-8 shadow">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{validator.icon}</div>
            <h1 className="text-3xl font-bold">{validator.title}</h1>
          </div>
          <div className="text-sm text-gray-500">Last updated {validator.lastUpdated}</div>
        </div>

        <section className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Overview</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{validator.overview}</p>
        </section>

        <section className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Install</h3>
          <div className="bg-gray-900 text-white rounded p-3 text-sm font-mono">{validator.installation}</div>
        </section>

        <section className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Example</h3>
          <pre className="bg-gray-900 text-white rounded p-3 text-sm font-mono">{validator.example}</pre>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-2">API Reference</h3>
          <div className="bg-gray-50 border rounded p-4 text-sm">
            <div className="mb-2"><strong>Endpoint:</strong> <code>{validator.api.endpoint}</code></div>
            <div className="mb-2"><strong>Method:</strong> <code>{validator.api.method}</code></div>
            <div className="mb-2"><strong>Request:</strong></div>
            <pre className="bg-white border rounded p-2 text-xs font-mono"><code>{JSON.stringify(validator.api.request, null, 2)}</code></pre>
            <div className="mb-2 mt-3"><strong>Response:</strong></div>
            <pre className="bg-white border rounded p-2 text-xs font-mono"><code>{JSON.stringify(validator.api.response, null, 2)}</code></pre>
          </div>
        </section>

        <div className="mt-6 flex gap-3">
          <Link to="/hub" className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">Back to Hub</Link>
          <a href="#" className="px-4 py-2 bg-teal-600 text-white rounded">Open Sandbox</a>
        </div>
      </main>
    </div>
  );
}
