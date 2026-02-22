import React from 'react'
import Header from "../components/Header";
import Footer from "../components/footer";
import FixedCuztomizebtn from '../components/fixedCuztomizebtn';

const services = () => {
  return (
    <>
      <Header />
      <FixedCuztomizebtn />
      <section className="relative h-[450px] w-full flex items-center justify-center text-center">
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-[url('/src/assets/Image/nature.jpg')] -z-10">
          <div className="absolute w-full h-full bg-black/20"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-white text-8xl font-normal lowercase">
            Our Services
          </h1>
        </div>
      </section>

      <section className="bg-white py-20 px-45">
        <div className="grid grid-cols-2 gap-20 items-center">

          <div>
            <img
              src="/src/assets/Image/service-1.jpg"
              alt="Web Design Service" width={370} height={120}
            />
          </div>

          <div className="flex flex-col items-start">

            <h2 className="text-[30px] font-serif text-[#4a5d45] mb-8">
              Web Design
            </h2>

            <p className="text-[17px] text-[#4a5d45] mb-6 w-lg">
              Tell your visitor how your service can improve their life. Connect with
              the problem that they’re trying to solve and address any objections
              you think they might have.
            </p>

            <p className="text-[#4a5d45] text-[17px] mb-10 w-lg">
              What is the biggest benefit your customer will get from this? Keep your
              target audience in mind.
            </p>

            <h3 className="text-3xl font-serif text-[#4a5d45] mb-10">
              From $99
            </h3>

            <a
              href="/contact"
              className="border border-[#4a5d45] text-[#4a5d45] px-10 py-3 rounded hover:bg-gray-50 transition duration-300"
            >
              Start a Project
            </a>
          </div>

        </div>
      </section>
      <section className="bg-white py-10 px-45">
        <div className="grid grid-cols-2 gap-20 items-center">

          <div>
            <img
              src="/src/assets/Image/service-2.jpg"
              alt="Web Design Service" width={370} height={120}
            />
          </div>

          <div className="flex flex-col items-start">

            <h2 className="text-[30px] font-serif text-[#4a5d45] mb-8">
              Web Design
            </h2>

            <p className="text-[17px] text-[#4a5d45] mb-6 w-lg">
              Tell your visitor how your service can improve their life. Connect with
              the problem that they’re trying to solve and address any objections
              you think they might have.
            </p>

            <p className="text-[#4a5d45] text-[17px] mb-10 w-lg">
              What is the biggest benefit your customer will get from this? Keep your
              target audience in mind.
            </p>

            <h3 className="text-3xl font-serif text-[#4a5d45] mb-10">
              From $99
            </h3>

            <a
              href="/contact"
              className="border border-[#4a5d45] text-[#4a5d45] px-10 py-3 rounded hover:bg-gray-50 transition duration-300"
            >
              Start a Project
            </a>
          </div>

        </div>
      </section>
      <section className="bg-white py-10 px-45">
        <div className="grid grid-cols-2 gap-20 items-center">

          <div>
            <img
              src="/src/assets/Image/service-3.jpg"
              alt="Web Design Service" width={370} height={120}
            />
          </div>

          <div className="flex flex-col items-start">

            <h2 className="text-[30px] font-serif text-[#4a5d45] mb-8">
              Web Design
            </h2>

            <p className="text-[17px] text-[#4a5d45] mb-6 w-lg">
              Tell your visitor how your service can improve their life. Connect with
              the problem that they’re trying to solve and address any objections
              you think they might have.
            </p>

            <p className="text-[#4a5d45] text-[17px] mb-10 w-lg">
              What is the biggest benefit your customer will get from this? Keep your
              target audience in mind.
            </p>

            <h3 className="text-3xl font-serif text-[#4a5d45] mb-10">
              From $99
            </h3>

            <a
              href="/contact"
              className="border border-[#4a5d45] text-[#4a5d45] px-10 py-3 rounded hover:bg-gray-50 transition duration-300"
            >
              Start a Project
            </a>
          </div>

        </div>
      </section>

      <section className="bg-[#f8f9f8] py-24 px-20">
        <div className="grid grid-cols-2 gap-16 items-start">

          <div className="flex flex-col items-start">
            <h2 className="text-[40px] font-serif text-[#4a5d45] mb-10">
              Why Love Nature
            </h2>

            <p className="text-[#4a5d45] text-[17px] mb-8">
              Your customers just learned what services you offer. Tell them why they
              should work with you or your team, for example you could highlight your
              experience and positive client reviews.
            </p>

            <p className="text-[#4a5d45] text-[17px]">
              The badges illustrate this. We also focus on key benefits they will get while
              using our services, namely quick turnaround times and dedicated support.
              You could also use them to show awards you won for your best work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-16 gap-x-8">

            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow mb-4">
                <span className="text-4xl">🎖️</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">8 Years Experience</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow mb-4">
                <span className="text-4xl">⭐</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">5 Star Rating</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow mb-4">
                <span className="text-4xl">🔄</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Quick Turnaround</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow mb-4">
                <span className="text-4xl">🎧</span>
              </div>
              <p className="text-gray-500 text-sm font-medium">Dedicated Support</p>
            </div>

          </div>

        </div>
      </section>

      <Footer />
      
      

    </>
  )
}

export default services
