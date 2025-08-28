import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-green-900 text-white">
      <Head>
        <title>Ashadul Islam - Personal WordPress Theme</title>
        <meta name="description" content="Ashadul Islam Personal Website" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex justify-between items-center py-6 mb-12">
          <div className="logo">
            <h1 className="text-3xl font-bold">Ashadul <span className="text-yellow-400">Islam</span></h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#" className="hover:text-yellow-400 transition-colors">Home</Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">About</Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">Services</Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">Portfolio</Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">Contact</Link>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative w-64 h-64">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
                alt="Ashadul Islam"
                fill
                className="rounded-full object-cover border-4 border-white shadow-lg"
              />
            </div>
          </div>
          <div className="w-full md:w-2/3">
            <span className="inline-block bg-yellow-400 text-green-900 px-4 py-1 rounded-full font-semibold mb-4">
              Web Developer
            </span>
            <h2 className="text-4xl font-bold mb-6">I'm a Pakistani man with traditional experience for over 25 years.</h2>
            <p className="mb-6 text-lg">
              My workload is to contain and today's. I'm a web developer and quote designer living in New York, USA. I personally enjoy my lives in town, offices and local.
            </p>
            <button className="bg-yellow-400 text-green-900 font-semibold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors">
              Download CV
            </button>
          </div>
        </section>

        {/* About Section */}
        <div className="section-title mb-12">
          <h2 className="text-3xl font-bold text-center relative inline-block">
            <span className="relative z-10 bg-green-900 px-6">ABOUT ME</span>
            <div className="absolute h-0.5 bg-white w-full top-1/2 left-0 -z-10"></div>
          </h2>
        </div>
        
        <section className="mb-20">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">My Real Life is Up to You? I am a WordPress Developer</h3>
            <p className="mb-8">
              I'm a web developer and quote designer living in New York, USA. I personally enjoy my lives in town, offices and local. It will demonstrate from lots and programmes in front and forth.
            </p>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Web Development</span>
                  <span>90%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-yellow-400 rounded-full" style={{width: '90%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Graphics Design</span>
                  <span>85%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-yellow-400 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">SEO Marketing</span>
                  <span>75%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div className="h-full bg-yellow-400 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <div className="section-title mb-12">
          <h2 className="text-3xl font-bold text-center relative inline-block">
            <span className="relative z-10 bg-green-900 px-6">Our Services</span>
            <div className="absolute h-0.5 bg-white w-full top-1/2 left-0 -z-10"></div>
          </h2>
        </div>
        
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-green-800 p-8 rounded-lg text-center transition-transform hover:-translate-y-2">
            <div className="text-4xl text-yellow-400 mb-6">
              <i className="fas fa-laptop-code"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">Web & Mobile Apps</h3>
            <p>Lorem ipsum dolor sit amet, nuscietur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
          </div>
          
          <div className="bg-green-800 p-8 rounded-lg text-center transition-transform hover:-translate-y-2">
            <div className="text-4xl text-yellow-400 mb-6">
              <i className="fas fa-paint-brush"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">Graphics Design</h3>
            <p>Lorem ipsum dolor sit amet, nuscietur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
          </div>
          
          <div className="bg-green-800 p-8 rounded-lg text-center transition-transform hover:-translate-y-2">
            <div className="text-4xl text-yellow-400 mb-6">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">SEO Marketing</h3>
            <p>Lorem ipsum dolor sit amet, nuscietur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore</p>
          </div>
        </section>

        {/* Timeline Section */}
        <div className="section-title mb-12">
          <h2 className="text-3xl font-bold text-center relative inline-block">
            <span className="relative z-10 bg-green-900 px-6">DURATION</span>
            <div className="absolute h-0.5 bg-white w-full top-1/2 left-0 -z-10"></div>
          </h2>
        </div>
        
        <p className="text-center mb-12">Some History of My Life, 1980 - 2019</p>
        
        <section className="relative max-w-4xl mx-auto mb-20">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-white"></div>
          
          <div className="mb-8 flex items-center">
            <div className="w-1/2 pr-12 text-right">
              <div className="font-bold text-yellow-400 mb-2">1993</div>
              <div className="bg-green-800 p-4 rounded-lg">
                <p>Lorem ipsum dolor sit amet.</p>
              </div>
            </div>
            <div className="w-1/2"></div>
          </div>
          
          <div className="mb-8 flex items-center">
            <div className="w-1/2"></div>
            <div className="w-1/2 pl-12">
              <div className="font-bold text-yellow-400 mb-2">2000</div>
              <div className="bg-green-800 p-4 rounded-lg">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
            </div>
          </div>
          
          <div className="mb-8 flex items-center">
            <div className="w-1/2 pr-12 text-right">
              <div className="font-bold text-yellow-400 mb-2">2010</div>
              <div className="bg-green-800 p-4 rounded-lg">
                <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, excepte lentigula ut aliquip ex ea commodo consequat.</p>
              </div>
            </div>
            <div className="w-1/2"></div>
          </div>
          
          <div className="mb-8 flex items-center">
            <div className="w-1/2"></div>
            <div className="w-1/2 pl-12">
              <div className="font-bold text-yellow-400 mb-2">2015</div>
              <div className="bg-green-800 p-4 rounded-lg">
                <p>Numeroa general invoida ut aliquip ex ea commodo consequat.</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="w-1/2 pr-12 text-right">
              <div className="font-bold text-yellow-400 mb-2">2019</div>
              <div className="bg-green-800 p-4 rounded-lg">
                <p>Ut enim ad minim veniam ornobrum, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>
            </div>
            <div className="w-1/2"></div>
          </div>
        </section>

        {/* Contact Section */}
        <div className="section-title mb-12">
          <h2 className="text-3xl font-bold text-center relative inline-block">
            <span className="relative z-10 bg-green-900 px-6">CONTACT ME</span>
            <div className="absolute h-0.5 bg-white w-full top-1/2 left-0 -z-10"></div>
          </h2>
        </div>
        
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-green-800 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">CONTACT INFO</h3>
            <p className="mb-2"><i className="fas fa-envelope mr-2"></i> Sun-independent wisdom</p>
            <p><i className="fas fa-phone mr-2"></i> KIDS SAS ONE PID</p>
          </div>
          
          <div className="bg-green-800 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">ADDRESS</h3>
            <p className="mb-2"><i className="fas fa-map-marker-alt mr-2"></i> Will visit TDD School, Suite 450, New York</p>
            <p>Also find us social media below</p>
          </div>
          
          <div className="bg-green-800 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">SOCIAL MEDIA</h3>
            <p className="mb-4">And find us social media below</p>
            <div className="flex space-x-4">
              <a href="#" className="text-white text-xl hover:text-yellow-400 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-white text-xl hover:text-yellow-400 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white text-xl hover:text-yellow-400 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white text-xl hover:text-yellow-400 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-green-800 rounded-lg p-8 mb-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6">Newsletter</h3>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-6 py-3 rounded-l-full text-green-900 focus:outline-none"
            />
            <button className="bg-yellow-400 text-green-900 font-semibold px-8 py-3 rounded-r-full hover:bg-yellow-300 transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-green-800 py-8 text-center">
        <p>&copy; 2023 Ashadul Islam. All Rights Reserved.</p>
      </footer>

      <style jsx global>{`
        body {
          background-color: #064e3b;
        }
      `}</style>
    </div>
  );
}