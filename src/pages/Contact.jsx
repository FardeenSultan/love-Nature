import React from 'react'
import Header from '../components/Header'
import Footer from '../components/footer';
import FixedCuztomizebtn from '../components/fixedCuztomizebtn';
import { FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';


const Contact = () => {
  return (
    <>
      <Header />
      <FixedCuztomizebtn />
      <section className="relative h-[450px] w-full flex items-center justify-center text-center">
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-[url('/src/assets/Image/contact-hero-1.jpg')] -z-10">
          <div className="absolute w-full h-full bg-black/20"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-white text-8xl font-normal lowercase">
            Contact Us
          </h1>
        </div>
      </section>
      <section className="bg-white py-24 px-32">
        <div className="grid grid-cols-2 gap-24 items-start">

          <div className="flex flex-col items-start">
            <h2 className="text-[50px] font-serif text-[#4a5d45] mb-12">
              You can find us at
            </h2>

            <div className="mb-10">
              <p className="text-gray-400 text-[13px] uppercase mb-2">Email</p>
              <p className="text-[#4a5d45] text-[20px]">fardeen.sultan07@gmail.com</p>
            </div>

            <div className="mb-10">
              <p className="text-gray-400 text-[13px] uppercase mb-2">Phone Number</p>
              <p className="text-[#4a5d45] text-[20px]">202-555-0188</p>
            </div>

            <div className="mb-12">
              <p className="text-gray-400 text-[13px] uppercase mb-2">Location</p>
              <p className="text-[#4a5d45] text-[20px]">
                2360 Hood Avenue, San Diego, CA, 92123
              </p>
            </div>

            <div className="flex gap-4">
              <a href="https://twitter.com" target="" rel=""
                className="w-12 h-12 bg-[#4a5d45] text-white rounded-full flex items-center justify-center hover:bg-[#3b4a37] transition duration-300">
                <FaTwitter size={20} />
              </a>

              <a href="https://instagram.com" target="" rel=""
                className="w-12 h-12 bg-[#4a5d45] text-white rounded-full flex items-center justify-center hover:bg-[#3b4a37] transition duration-300">
                <FaInstagram size={20} />
              </a>

              <a href="https://youtube.com" target="" rel=""
                className="w-12 h-12 bg-[#4a5d45] text-white rounded-full flex items-center justify-center hover:bg-[#3b4a37] transition duration-300">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start w-full">
            <h2 className="text-[50px] font-serif text-[#4a5d45] mb-12">
              Let's get in touch
            </h2>

            <form className="w-full flex flex-col gap-6">
              <input
                type="text"
                placeholder="Your Name *"
                className="w-full border border-gray-200 p-4 rounded text-gray-600 placeholder:text-gray-300"
              />

              <input
                type="email"
                placeholder="Your Email *"
                className="w-full border border-gray-200 p-4 rounded text-gray-600 placeholder:text-gray-300"
              />

              <textarea
                placeholder="Message"
                rows="6"
                className="w-full border border-gray-200 p-4 rounded text-gray-600 placeholder:text-gray-300 resize-none"
              ></textarea>

              <button
                type="submit"
                className="bg-[#FFD740] hover:bg-[#ffcf1a] text-[#4a5d45] px-10 py-4 rounded font-bold text-[17px] transition w-fit mt-4"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <section className="bg-[#f8f9f8] py-24 px-24">
        <div className="text-center mb-16">
          <h2 className="text-[45px] font-serif text-[#4a5d45] w-2xl mx-auto font-normal">
            We are optimists who love to work together
          </h2>
        </div>

        {/* 2. Team Grid (4 Columns) */}
        <div className="grid grid-cols-4 gap-6">

          {/* Member 1 */}
          <div className="shadow">
            <img
              src="/src/assets/Image/cavatar_1.jpg"
              alt="Team Member"
              className="w-full h-full"
            />
          </div>

          <div className="shadow">
            <img
              src="/src/assets/Image/cavatar_2.jpg"
              alt="Team Member"
              className="w-full h-full"
            />
          </div>

          <div className="shadow">
            <img
              src="/src/assets/Image/cavatar_3.jpg"
              alt="Team Member"
              className="w-full h-full"
            />
          </div>

          <div className="shadow">
            <img
              src="/src/assets/Image/cavatar_4.jpg"
              alt="Team Member"
              className="w-full h-full"
            />
          </div>

        </div>
      </section>
      <Footer />
    </>
  )
}

export default Contact
