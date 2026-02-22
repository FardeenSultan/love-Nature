import React from "react";
import FixedCuztomizebtn from "../components/fixedCuztomizebtn";
import Footer from "../components/footer";
import Header from "../components/Header";

const About = () => {
  return (
    <>
      <Header />
      <FixedCuztomizebtn />
      <section className="relative h-[450px] w-full flex items-center justify-center text-center">
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-[url('/src/assets/Image/about-hero.jpg')] -z-10">
          <div className="absolute w-full h-full bg-black/20"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-white text-8xl font-normal lowercase">
            about us
          </h1>
        </div>
      </section>

      <section className="bg-white">
        <div className="bg-white py-25 px-80 flex flex-col items-center justify-center text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-serif text-[#4a5d45]">
              We’re a highly collaborative and supportive team, coming together
              on every project to ensure our clients get the very best result.
            </h2>
          </div>
        </div>

        <div className="px-32 py-10 bg-white">
          <div>
            <img src="/src/assets/Image/deerpic.jpg" alt="Deer in Mountains" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-16 text-center">
          <div className="flex flex-col items-center">
            <h2 className="text-3xl font-serif text-[#4a5d45] mb-6">
              Our Mission
            </h2>
            <p className="text-gray-500 text-[17px]">
              We build the best product that creates the most value for our
              customers, use business to inspire and implement environmentally
              friendly solutions.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <h2 className="text-3xl font-serif text-[#4a5d45] mb-6">
              Our Values
            </h2>
            <p className="text-gray-500 text-[17px]">
              We strive to go above and beyond for our clients no matter the
              challenge. We aim to deliver our very best work every single day
              across our services.
            </p>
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
            “Love Nature has an amazing team of hard working professionals. It
            has been a pleasure to meet them.”{" "}
          </h2>
        </div>

        <div className="flex flex-col items-center">
          <img
            src="/src/assets/Image/avatar_on_about.png"
            alt="Emily Davis"
            className="w-15 h-15 rounded-full mb-4"
          />

          <p className="text-gray-500 text-sm tracking-widest uppercase font-medium">
            Emily Davis
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default About;
