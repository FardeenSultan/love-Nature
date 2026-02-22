import React from 'react';
import FixedCuztomizebtn from '../components/fixedCuztomizebtn';
import Footer from '../components/footer';
import Header from '../components/Header';

const Hero = () => {
  return (
    <>
      <Header />
      {/* hero sec */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center text-center text-white">

        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-[url('/src/assets/Image/header-hero.jpg')] -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
        </div>

        <div className="relative z-10 px-4 pt-24 flex flex-col items-center">
          <h4 className="text-xl md:text-3xl">
            we all love
          </h4>
          <h1 className="text-7xl md:text-[120px] mb-10">
            nature
          </h1>
          <p className="text-white">
            Look deep into nature, and you will
          </p>
          <p className="text-white mb-10">
            understand everything better.
          </p>
          <a
            href="/contact"
            className="bg-[#FFD740] hover:bg-[#ffcf1a] text-black px-10 py-3 rounded-md font-bold"
          >
            Get Started
          </a>
        </div>
        <FixedCuztomizebtn />
      </section>
      {/* our services */}
      <section className="bg-white py-25 px-22">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-normal text-[#536942]">
            Our Services
          </h2>
          <div className="w-25 h-1 bg-yellow-400 mx-auto mt-4"></div>
        </div>
        {/* cards */}
        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* card 1 */}
          <div className="flex flex-col">
            <div className="w-full">
              <img src="/src/assets/Image/service-1.jpg" className="w-full h-full rounded" />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl text-[#536942]">Web Design</h3>
              <p className="text-[#536942] text-[18px] mt-4">
                Focus on how you can help and benefit your user. Use simple words so that you don't confuse people.
              </p>
            </div>
          </div>
          {/* card 2 */}
          <div className="flex flex-col">
            <div className="w-full">
              <img src="/src/assets/Image/service-2.jpg" className="w-full h-full rounded" />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl text-[#536942]">Graphic Design</h3>
              <p className="text-[#536942] text-[18px] mt-4">
                Focus on how you can help and benefit your user. Use simple words so that you don't confuse people.
              </p>
            </div>
          </div>
          {/* card 3 */}
          <div className="flex flex-col">
            <div className="w-full">
              <img src="/src/assets/Image/service-3.jpg" className="w-full h-full rounded" />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl text-[#536942]">Content Creation</h3>
              <p className="text-[#536942] text-[18px] mt-4">
                Focus on how you can help and benefit your user. Use simple words so that you don't confuse people.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* intro sec */}
      <section className="bg-[#f8f9f8] py-10 px-30 flex flex-col items-center justify-center text-center">

        <div className="text-[100px] leading-none text-[#c2cfbc] font-serif">
          “
        </div>

        <div className="w-2xl mx-auto">
          <h2 className="text-2xl font-serif text-[#4a5d45] mb-10 italic">
            “Original and with an innate understanding of their customer’s needs, the team at Love Nature are always a pleasure to work with.”
          </h2>
        </div>

        <div className="flex flex-col items-center">
          <img
            src="/src/assets/Image/janemiller.png"
            alt="Jane Miller"
            className="w-15 h-15 rounded-full mb-4"
          />

          <p className="text-gray-500 text-sm tracking-widest uppercase font-medium">
            Jane Miller
          </p>
        </div>

      </section>
      {/* paragragh wala */}
      <section className="bg-white py-20 px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-16 items-center">

          <div className="flex flex-col items-start">
            <p className="text-[#4a5d45] text-sm uppercase mb-6">
              About Us
            </p>

            <h2 className="text-[35px] font-serif tracking-wide text-[#4a5d45] mb-8">
              Tell website visitors who you are and why they should choose your business.
            </h2>

            <p className="text-[#4a5d45] font-mono mb-10 w-lg">
              Because when a visitor first lands on your website, you're a stranger to them.
              They have to get to know you in order to want to read your blog posts,
              subscribe to your email newsletter, or buy what you're selling.
            </p>

            <a
              href="/about"
              className="border border-[#4a5d45] text-[#4a5d45] px-10 py-3 rounded-md hover:bg-[#f8f9f8] transition duration-300 inline-block font-medium"
            >
              Find Out More
            </a>
          </div>

          <div className="flex justify-end">
            <img
              src="/src/assets/Image/leaf.jpg"
              alt="About Nature" width={400} height={500}
            />
          </div>

        </div>
      </section>
      {/* last wala */}
      <section className="relative w-full flex flex-col items-center justify-center text-center py-20">

        <div className="absolute w-full h-full bg-[url('/src/assets/Image/footer-hero-big.jpg')] bg-cover bg-center -z-10">
          
          <div className="absolute top-0 left-0 w-full h-full bg-white/20"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">

          <h2 className="text-[50px] font-serif text-[#4a5d45] mb-6 uppercase">
            Questions?
          </h2>

          <p className="text-[#4a5d45] text-lg text-[20px] font-normal">
            Whether you're curious about features, a free trial, or
          </p>
          <p className="text-[#4a5d45] text-lg text-[20px] mb-10 font-normal">
            even press, we're here to answer any questions.
          </p>

          <a
            href="/contact"
            className="bg-[#FFD740] hover:bg-[#b89723] text-black px-12 py-4 rounded-md text-[17px] transition shadow-sm inline-block"
          >
            Let's Talk Now
          </a>
        </div>

      </section>
      <Footer />
    </>
  );
};

export default Hero;
