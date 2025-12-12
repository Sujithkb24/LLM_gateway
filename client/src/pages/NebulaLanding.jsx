import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function NebulaLanding() {
  const logoRef = useRef(null);
  const navRefs = useRef([]);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const graphicsRefs = useRef([]);
  const bottomTextRef = useRef(null);
  const aboutLabelRef = useRef(null);
  const aboutTextRef = useRef(null);
  const terminalRef = useRef(null);
  const featuresHeadingRef = useRef(null);
  const featuresGridRef = useRef(null);
  const featureCardsRefs = useRef([]);
  const featureIconsRefs = useRef([]);
  const footerRef = useRef(null);

  const features = [
    {
      icon: <img src="/h1.jpg" alt="Unified Threat Detection" className="w-20 h-20" />,
      title: 'Unified Threat Detection',
      description: 'We handle the complexity of 7 security validators (Gibberish, PII, Jailbreak, Toxicity, Injection, Base64, Image Fraud) so you don\'t have to manage multiple point solutions. One API. Complete protection.',
      highlights: [
        'All validators in single platform',
        'No fragmented integrations needed',
        'Automatic threat identification'
      ]
    },
    {
      icon: <img src="/h2.jpg" alt="Unified Threat Detection" className="w-20 h-20" />,
      title: 'Enterprise-Grade Compliance',
      description: 'Compliance is hard. We make it seamless. Our platform handles regulatory requirements for BFSI, Healthcare, and SaaS—with audit trails, SLAs, and certifications built-in.',
      highlights: [
        'ISO 27001 certification ready',
        'HIPAA & RBI compliant',
        'Automatic audit logging'
      ]
    },
    {
      icon: <img src="/h3.jpg" alt="Unified Threat Detection" className="w-20 h-20" />,
      title: 'Developer-First Safety',
      description: 'We translate enterprise security into simple APIs. Free tier, open-source SDKs, and a playground mean developers can implement safety without becoming security experts.',
      highlights: [
        'Simple REST & gRPC APIs',
        'SDKs for all languages',
        'Interactive API playground'
      ]
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Logo animation - fade in with slight scale
    gsap.fromTo(logoRef.current, 
      { opacity: 0, scale: 0.8, y: -20 },
      { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    // Nav items staggered animation
    gsap.fromTo(navRefs.current, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.3
      }
    );

    // Headline staggered letters/words animation
    gsap.fromTo(headlineRef.current.children, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        stagger: 0.05,
        ease: "power3.out",
        delay: 0.5
      }
    );

    // Subtitle animation
    gsap.fromTo(subtitleRef.current, 
      { opacity: 0, x: -30 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        ease: "power2.out",
        delay: 0.9
      }
    );

    // Graphics staggered fade and scale animation
    gsap.fromTo(graphicsRefs.current, 
      { opacity: 0, scale: 0.7, rotation: -10 },
      { 
        opacity: 1, 
        scale: 1, 
        rotation: 0,
        duration: 0.8, 
        stagger: 0.15,
        ease: "back.out(1.7)",
        delay: 1.2
      }
    );

    // Bottom text animation
    gsap.fromTo(bottomTextRef.current, 
      { opacity: 0, scale: 0.9, x: 50 },
      { 
        opacity: 1, 
        scale: 1, 
        x: 0,
        duration: 1, 
        ease: "power3.out",
        delay: 1.8
      }
    );

    // About section entrance animations with ScrollTrigger
    gsap.fromTo(aboutLabelRef.current, { opacity: 0, x: -120, scale: 0.95 }, { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: aboutLabelRef.current, start: "top 85%", toggleActions: "play reverse play reverse" } });

    gsap.fromTo(aboutTextRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: aboutTextRef.current, start: "top 85%", toggleActions: "play reverse play reverse" } });

    gsap.fromTo(terminalRef.current, { opacity: 0, x: 120, scale: 0.98 }, { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: terminalRef.current, start: "top 85%", toggleActions: "play reverse play reverse" } });

    // Features section heading and cards on scroll
    gsap.fromTo(featuresHeadingRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: featuresHeadingRef.current, start: "top 90%", toggleActions: "play reverse play reverse" } });

    gsap.fromTo(featureCardsRefs.current, { opacity: 0, y: 40, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.15, ease: "back.out(1.4)", scrollTrigger: { trigger: featuresGridRef.current, start: "top 85%", toggleActions: "play reverse play reverse" } });

    // Hover rotation for feature icons - rotate 90deg on enter, rotate back on leave
    featureIconsRefs.current.forEach((el) => {
      if (!el) return;
      // ensure 0 rotation initially
      gsap.set(el, { rotation: 0, transformOrigin: '50% 50%' });

      const enterHandler = () => gsap.to(el, { rotation: 90, duration: 0.5, ease: 'power2.out' });
      const leaveHandler = () => gsap.to(el, { rotation: 0, duration: 0.5, ease: 'power2.out' });

      el.__nebulaEnter = enterHandler;
      el.__nebulaLeave = leaveHandler;

      el.addEventListener('mouseenter', enterHandler);
      el.addEventListener('mouseleave', leaveHandler);
    });

    // Footer animation - entrance and exit
    gsap.fromTo(footerRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: footerRef.current, start: 'top 95%', toggleActions: 'play reverse play reverse' } });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());

      // Clean up hover listeners and animations
      featureIconsRefs.current.forEach((el) => {
        if (!el) return;
        el.removeEventListener('mouseenter', el.__nebulaEnter);
        el.removeEventListener('mouseleave', el.__nebulaLeave);
        gsap.killTweensOf(el);
      });
      // kill footer animations & other tweens if any
      gsap.killTweensOf(footerRef.current);
    };
  }, []);


  return (
    <>
      <div className="min-h-screen w-full font-arimo bg-[#f3f3c4] text-black flex flex-col items-center px-6 md:p-28 md:pt-6">
        {/* Top Bar */}
        <header className="w-full flex justify-between items-center py-6">
          <div className="flex items-center gap-3 text-xl font-bold">
            <div ref={logoRef} className="flex items-center gap-3 bg-black text-white px-5 py-2 rounded-full">
              <img
                src="/N.jpg" 
                alt="Nebula Logo"
                className="w-7 h-7 object-contain"
              />
              <span className="text-lg font-semibold">NEBULA.AI</span>
            </div>
          </div>
          <nav className="flex gap-32 text-lg font-extrabold">
            <a
              ref={el => navRefs.current[0] = el}
              href="#"
              className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
            >
              HOME
            </a>

            <a
              ref={el => navRefs.current[1] = el}
              href="/hub"
              className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
            >
              HUB
            </a>

            <a
              ref={el => navRefs.current[2] = el}
              href="#"
              className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
            >
              DOCS
            </a>
          </nav>
        </header>

        {/* Headline */}
        <section className="w-full max-w-7xl">
          <h1 ref={headlineRef} className="text-4xl md:text-8xl font-extrabold font-aldrich leading-tight">
            CROSS-PROVIDER LLM <br /> VALIDATION
          </h1>
          <p ref={subtitleRef} className="mt-2 text-lg md:text-xl font-extrabold max-w-5xl">
            COMPREHENSIVE CHECKS FOR TOXICITY, INJECTIONS, AND PAYLOADS—DROP-IN FOR ANY LLM
            WORKFLOW, WITH UNIFIED THREAT NEUTRALIZATION
          </p>
        </section>

        <section className="w-full max-w-5xl mt-4 grid grid-cols-1 md:grid-cols-4 gap-2 md:self-start">
          <div className="aspect-square bg-[#f3f3c4] rounded-xl overflow-hidden transition-transform duration-300 hover:rotate-90">
            <img
              ref={el => graphicsRefs.current[0] = el}
              src="/1.jpg"
              alt="Graphic 1"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="aspect-square bg-[#f3f3c4] rounded-xl overflow-hidden transition-transform duration-300 hover:rotate-90">
            <img
              ref={el => graphicsRefs.current[1] = el}
              src="/2.jpg"
              alt="Graphic 2"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="aspect-square bg-[#f3f3c4] rounded-xl overflow-hidden transition-transform duration-300 hover:rotate-90">
            <img
              ref={el => graphicsRefs.current[2] = el}
              src="/3.jpg"
              alt="Graphic 3"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="aspect-square bg-[#f3f3c4] rounded-xl overflow-hidden transition-transform duration-300 hover:rotate-90">
            <img
              ref={el => graphicsRefs.current[3] = el}
              src="/4.jpg"
              alt="Graphic 4"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Bottom Text */}
        <h2 ref={bottomTextRef} className="mt-6 mb-20 text-2xl md:text-4xl font-bold text-right self-end w-full">
          BUILD AI APPLICATIONS CONFIDENTLY
        </h2>
      </div>


      <section className="w-full min-h-screen bg-black text-white flex items-center px-8 md:px-20 py-10 ">
      
      <div className="flex gap-12 items-start w-[55%]">
        

        <h1 ref={aboutLabelRef} className="text-[200px] font-aldrich font-extrabold leading-none tracking-tight text-[#f3f3c4] rotate-180 -mr-6 writing-vertical">
          ABOUT
        </h1>

        {/* US + TEXT CONTENT */}
        <div ref={aboutTextRef}>
          <h2 className="text-[200px] font-aldrich font-extrabold leading-none tracking-tight text-[#f3f3c4]">
            US
          </h2> 

          <p className="text-3xl font-aldrich  mt-6 max-w-md leading-relaxed opacity-90">
            Nebula LLM Gateway is an enterprise-grade 
            security platform that provides developers 
            and organizations with a unified solution 
            to validate and secure every LLM interaction 
            before it reaches your users.
          </p>
        </div>
      </div>

    {/* RIGHT SIDE TERMINAL UI */}
<div className="w-[65%] flex justify-end items-center">
  <div ref={terminalRef} className="relative w-[90%] h-[90vh] rounded-3xl overflow-hidden shadow-2xl bg-[#0d0d0d] border border-[#1f1f1f]">

    {/* Glow */}
    <div className="absolute inset-0 rounded-3xl blur-3xl opacity-40 bg-gray-800 pointer-events-none"></div>

    {/* Terminal Header */}
    <div className="relative flex items-center gap-2 px-4 py-3 bg-[#111] border-b border-[#1f1f1f]">
      <span className="w-3 h-3 rounded-full bg-red-500"></span>
      <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
      <span className="w-3 h-3 rounded-full bg-green-500"></span>

      <p className="ml-4 text-gray-400 text-sm font-mono">
        api/models/security.py
      </p>
    </div>

    {/* Code Block */}
    <pre className="relative p-6 text-[14px] leading-6 font-mono text-gray-200 overflow-y-auto h-full">
{`from pydantic import BaseModel, Field


class PIIDetectionRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Text to analyze for PII")
    detect_email: bool = True
    detect_phone: bool = True
    detect_ssn: bool = True
    detect_credit_card: bool = True
    detect_ip_address: bool = True
    detect_url: bool = True
    detect_api_keys: bool = True


class PIIRedactionRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Text to redact PII from")
    redact_email: bool = True
    redact_phone: bool = True
    redact_ssn: bool = True
    redact_credit_card: bool = True
    redact_ip_address: bool = True
    redact_url: bool = True
    redact_api_keys: bool = True
    mask_char: str = Field("*", max_length=1, description="Character to use for masking")
    show_redacted_count: bool = True
`}
    </pre>
  </div>
</div>


    </section>


    <section className="relative overflow-hidden bg-black px-4 pb-24 sm:px-8 lg:px-16">
      {/* Main container */}
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <h2 ref={featuresHeadingRef} className="mb-20 mt-14 text-center font-aldrich justify-end flex font-extrabold  text-5xl  text-white sm:text-6xl">
          WE DO THE HARD WORK
        </h2>

        {/* Features Grid - 3 columns */}
        <div ref={featuresGridRef} className="grid gap-16 sm:grid-cols-1 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} ref={el => featureCardsRefs.current[index] = el} className="flex flex-col items-start">
              {/* Graphic Placeholder */}
              <div className="mb-8 h-32 w-32 flex items-center justify-center">
                <div ref={el => featureIconsRefs.current[index] = el} className="text-7xl mr-10">
                  {feature.icon}
                </div>
                {/* 
                  REPLACE WITH YOUR GRAPHICS:
                  - Use SVG components
                  - Use image files
                  - Use icon libraries
                  Example:
                  <img src="/icons/riveting-design.svg" alt={feature.label} />
                  OR
                  <RivetingDesignIcon size={128} />
                */}
              </div>

              {/* Label */}
              <h3 className="mb-4 text-xl font-bold font-aldrich text-[#f3f3c4] tracking-widest">
                {feature.title}
              </h3>

              {/* Description */}
              <p className=" leading-relaxed text-gray-300 text-left">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    
    {/* Footer */}
    <footer  className="w-full bg-black font-arimo text-gray-200 py-12 px-6 md:px-20">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <div className="col-span-1">
          <div className="flex items-center gap-3">
            <img src="/N.jpg" alt="Nebula" className="w-9 h-9 rounded-full" />
            <span className="text-lg font-semibold">NEBULA.AI</span>
          </div>
          <p className="mt-4 text-sm text-gray-400 max-w-xs">A cross-provider LLM security gateway, validating and protecting interactions before they reach users.</p>
          <div className="mt-6 flex gap-3">
            <img src="/h1.jpg" alt="h1" className="w-9 h-9 rounded-md object-cover" />
            <img src="/h2.jpg" alt="h2" className="w-9 h-9 rounded-md object-cover" />
            <img src="/h3.jpg" alt="h3" className="w-9 h-9 rounded-md object-cover" />
          </div>
        </div>

        <div className="col-span-1">
          <h4 className="font-bold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#hub" className="hover:text-white">Hub</a></li>
            <li><a href="#docs" className="hover:text-white">Docs</a></li>
            <li><a href="#features" className="hover:text-white">Features</a></li>
          </ul>
        </div>

        <div className="col-span-1">
          <h4 className="font-bold text-white mb-3">Features</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 hover:text-white">
                <img src={`/${i + 1}.jpg`} alt="feature" className="w-7 h-7 rounded-sm object-cover" />
                {f.title}
              </li>
            ))}
          </ul>
        </div>

        
      </div>
      <div className="mt-8 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} NEBULA.AI — All rights reserved</div>
    </footer>

    </>
  );
}
