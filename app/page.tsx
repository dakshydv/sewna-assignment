import Header from "@/components/Header";
import { KeyPoints } from "@/components/KeyPoints";
import { Testimonial } from "@/components/Testimonial";
import { ClientPoints, DesignerPoints, Testimonials } from "@/lib/utils";
import Link from "next/link";

export default function SewnaLanding() {
  return (
    <div className="relative min-h-[min(100vh,900px)] w-full bg-transparent">
      <section className="min-h-[min(100vh,900px)] flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute w-full inset-x-0 top-0 z-50">
          <Header
            menuItems={[
              { label: "For Clients", href: "#clients" },
              { label: "For Designers", href: "#designers" },
              { label: "How It Works", href: "#how" },
            ]}
          />
        </div>
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("/hero1.jpg")' }}
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-[#00b67f] opacity-5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#00b67f] opacity-5 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-6xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-12">
            <h1 className="text-6xl mt-24 xl:mt-18 md:text-8xl font-extralight tracking-widest text-white mb-4">
              Fashion, reimagined
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-light tracking-wide md:max-w-3xl  mx-auto">
              Connect with independent fashion designers and bring your custom
              outfit ideas to life — uniquely made, just for you.
            </p>
          </div>

          {/* Joining Buttons */}
          <div className="flex gap-3 mt-8 w-full justify-center">
            <button
              type="button"
              // onClick={() => setActiveTab("designer")}
              className="rounded-full cursor-pointer transform transition-all duration-200 hover:scale-105 h-12 md:h-14 w-36 md:w-44 flex items-center justify-center px-3 py-2 bg-white/5 border border-white/10 text-white text-sm"
            >
              <span className="text-sm md:text-base font-normal leading-tight">
                I am a designer
              </span>
            </button>

            <Link
            href={"/portfolio"}
              type="button"
              // onClick={() => setActiveTab("client")}
              className="relative overflow-hidden rounded-full cursor-pointer transform transition-all duration-200 hover:scale-105 h-12 md:h-14 w-36 md:w-44 flex items-center justify-center px-3 py-2 bg-white/5 border border-white/10 text-white text-sm"
            >
              <span className="text-sm md:text-base font-normal leading-tight">
                I need a designer
              </span>
            </Link>
          </div>

          {/* Accent lines */}
          <div className="mt-20 flex items-center justify-center">
            <div className="h-px w-12 bg-gray-300" />
            <div className="h-px w-12 bg-[#00b67f] mx-2" />
            <div className="h-px w-12 bg-gray-300" />
          </div>
        </div>
      </section>

      {/* Brief info section */}
      <section className=" flex items-center justify-center px-6 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pb-12 pt-8 border-t border-gray-200">
            <div>
              <p className="text-4xl font-light text-black mb-2">500+</p>
              <p className="text-sm text-gray-600 font-light">
                Independent Designers
              </p>
            </div>
            <div>
              <p className="text-4xl font-light text-black mb-2">50+</p>
              <p className="text-sm text-gray-600 font-light">Countries</p>
            </div>
            <div>
              <p className="text-4xl font-light text-black mb-2">1000+</p>
              <p className="text-sm text-gray-600 font-light">
                Custom Creations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Clients */}
      <section className="min-h-[min(100vh,900px)] flex items-center justify-center px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Image Collage */}
            <div className="relative h-[600px]">
              {/* Main large image */}
              <div className="absolute top-0 left-0 w-2/3 h-3/5 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <img
                    src="/client1.jpg"
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </div>
              </div>

              {/* Top right small image */}
              <div className="absolute top-0 right-0 w-2/5 h-2/5 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <img
                    src="/client2.jpg"
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </div>
              </div>

              {/* Bottom left medium image */}
              <div className="absolute bottom-0 left-8 w-1/2 h-2/5 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-linear-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                  <img
                    src="/client3.jpg"
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </div>
              </div>

              {/* Bottom right small image */}
              <div className="absolute bottom-8 right-4 w-1/3 h-1/3 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-linear-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                  <img
                    src="/client4.jpg"
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </div>
              </div>

              {/* Accent circle */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#00b67f] opacity-10 rounded-full blur-2xl" />
            </div>

            {/* Right: Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm tracking-widest text-[#00b67f] font-light">
                  FOR CLIENTS
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl font-light text-black leading-tight">
                Your style, <br />
                your story
              </h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                Whether it's a wedding outfit, business attire, or everyday wear
                with a personal touch, SEWNA connects you with talented
                independent designers who bring your vision to life.
              </p>

              <div className="space-y-6 pt-6">
                {ClientPoints.map((x, i) => (
                  <div key={i}>
                    <KeyPoints title={x.title} desc={x.desc} />
                  </div>
                ))}
              </div>

              <button className="mt-8 px-8 py-4 bg-black text-white rounded-full font-light tracking-wide hover:bg-gray-800 transition-colors duration-300 flex items-center group">
                <span>Start exploring</span>
                <svg
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* For Designers */}
      <section className="min-h-[min(100vh,900px)] flex items-center justify-center px-6 py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-6 order-2 md:order-1">
              <div className="inline-block">
                <span className="text-sm tracking-widest text-[#00b67f] font-light">
                  FOR DESIGNERS
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl font-light text-black leading-tight">
                Showcase your craft, <br />
                grow your business
              </h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                SEWNA gives independent fashion designers a platform to reach
                clients worldwide. Build your portfolio, manage projects, and
                turn your passion into a thriving business.
              </p>

              <div className="space-y-6 pt-6">
                {DesignerPoints.map((x, i) => (
                  <div key={i}>
                    <KeyPoints title={x.title} desc={x.desc} />
                  </div>
                ))}
              </div>

              <Link href={"/portfolio"} className="mt-8 px-8 py-4 bg-black text-white rounded-full font-light tracking-wide hover:bg-gray-800 transition-colors duration-300 flex items-center group">
                <span>Join as designer</span>
                <svg
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>

            {/* Right: Single Large Image */}
            <div className="relative h-[700px] order-1 md:order-2">
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                {/* Designer working illustration */}
                <img
                  className="h-full w-full object-cover text-white "
                  src="/designer.jpg"
                  alt=""
                />
              </div>

              {/* Floating accent element */}
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-[#00b67f] opacity-10 rounded-full blur-3xl" />
              <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-black opacity-5 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="min-h-[min(100vh,900px)] flex items-center justify-center px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-4xl md:text-5xl font-light text-black mb-6">
              How SEWNA works
            </h3>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              A simple, streamlined process that brings designers and clients
              together
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-[#00b67f] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-light text-white">1</span>
                </div>
                <h4 className="text-xl font-light text-black">
                  Create profile
                </h4>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  Sign up and tell us about your style or showcase your
                  portfolio
                </p>
              </div>
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gray-200" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-[#00b67f] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-light text-white">2</span>
                </div>
                <h4 className="text-xl font-light text-black">
                  Match & connect
                </h4>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  Browse profiles or get discovered by clients who love your
                  work
                </p>
              </div>
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gray-200" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-[#00b67f] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-light text-white">3</span>
                </div>
                <h4 className="text-xl font-light text-black">Collaborate</h4>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  Share ideas, sketches, and feedback through our platform
                </p>
              </div>
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gray-200" />
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-[#00b67f] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-light text-white">4</span>
                </div>
                <h4 className="text-xl font-light text-black">Create magic</h4>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  Receive your custom creation and celebrate unique fashion
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="min-h-[min(100vh,900px)] flex items-center justify-center px-6 py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-light text-black mb-6">
              What people are saying
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Testimonials.map((x, i) => (
              <div key={i}>
                <Testimonial name={x.name} type={x.type} review={x.review} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* final section */}
      <section className="min-h-[80vh] flex items-center justify-center px-6 py-20 bg-black relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00b67f] opacity-10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#00b67f] opacity-10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-6xl font-light text-white mb-8 leading-tight">
            Ready to create <br />
            something extraordinary?
          </h3>
          <p className="text-lg md:text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto">
            Join SEWNA today and be part of a global community celebrating
            unique, handcrafted fashion
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-10 py-4 bg-white text-black rounded-full font-light tracking-wide hover:bg-gray-100 transition-colors duration-300 flex items-center group">
              <span>Get started as client</span>
              <svg
                className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>

            <Link href={"/portfolio"} className="px-10 py-4 bg-transparent text-white rounded-full font-light tracking-wide border border-white hover:bg-white hover:text-black transition-colors duration-300 flex items-center group">
              <span>Join as designer</span>
              <svg
                className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6 border-t border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <p className="text-3xl font-light tracking-widest mb-4">SEWNA</p>
              <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm">
                Connecting independent fashion designers with clients worldwide.
                Building a future where unique style meets exceptional
                craftsmanship.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-light tracking-widest mb-4 text-gray-500">
                PLATFORM
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    For Clients
                  </a>
                </li>
                <li>
                  <a
                    href="/portfolio"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    For Designers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-light tracking-widest mb-4 text-gray-500">
                COMPANY
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-xs font-light">
              © 2024 SEWNA. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors text-xs font-light"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors text-xs font-light"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
