import React from "react";
import { Link } from "react-router-dom";

const Jobsite = () => {
  return (
    <div>
      <header className="border bg-slate-100 px-10 py-5 font-Montserrat">
        {/* NAVBAR */}
        <div className="flex items-start justify-between">
          <img src="logo.png" alt="" className="h-5 w-24" />

          <nav className="font-Montserrat">
            <ul className="flex items-center gap-6 font-medium">
              <li>Demos</li>
              <li>Pages</li>
              <li>Support</li>
              <li>Contact</li>
            </ul>
          </nav>

          <div className="flex gap-5">
            <button>Login</button>
            <button>Sign up</button>
          </div>
        </div>

        {/* Find A Dream Job That Changes Life. */}
        <div className="flex items-center justify-between mt-16">
          <div className="max-w-lg">
            <h1 className="text-[48px] font-bold leading-tight">
              Find a dream
            </h1>
            <h1 className="text-[48px] font-bold leading-tight">Job that</h1>
            <h1 className="text-[48px] font-bold leading-tight">
              changes life.
            </h1>
            <p className="mt-3 text-gray-600">Build a page without coding.</p>
            <p className="mt-3 text-gray-600">Build your next job website.</p>
          </div>

          <img src="femalemodel2.png" alt="" className="max-w-sm" />
        </div>
      </header>
      <br />
      <br />

      <main>
        {/*Big Companies Are Here.*/}
        <div className="text-center">
          <h1 className="font-Montserrat font-bold text-[36px]">
            Big companies are here
          </h1>
          <div className="font-Montserrat text-[15px]">
            <p>
              With lots of unique blocks, you can easily build a page without
              coding. You have a business to run.
            </p>
            <p> Build your next consultancy website within few minutes.</p>
            <p>Stop worring about cross-browser bugs, designing new pages.</p>
          </div>
          <br />
          <br />
          <div className="text-center flex items-center justify-center gap-10">
            <img src="Object1.png" alt="" />
            <img src="Object2.png" alt="" />
            <img src="Object3.png" alt="" />
            <img src="Object4.png" alt="" />
            <img src="Object5.png" alt="" />
            <img src="Object6.png" alt="" />
          </div>
        </div>
        <br />
        <br />

        {/*Jobs Category.*/}
        <div className="border bg-brainwaveNavy h-[384px] font-Montserrat text-left px-32 py-1 ">
          <h4 className="text-white text-[30px] font-bold px-24">
            Jobs by category
          </h4>
          <div className="text-gray-400 text-[16px] px-24 mb-12">
            <p>With lots of unique blocks,</p>
            <p> you can easily build a page without coding.</p>
          </div>

          <div className="  grid grid-cols-3 py-3 px-24 gap-5">
            <div className="border rounded-lg h-[100px] w-[200PX] bg-brainwaveBlue text-center py-5">
              <p className="font-bold text-white">Design </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>
            <div className="border rounded-lg h-[100px] w-[200PX] bg-white text-center py-5">
              <p className="font-bold text-black">Marketing </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>

            <div className="border rounded-lg h-[100px] w-[200PX] bg-white text-center py-5">
              <p className="font-bold text-black">Engineering </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>
            <div className="border rounded-lg h-[100px] w-[200PX] bg-white text-center py-5">
              <p className="font-bold text-black">Mangement </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>
            <div className="border rounded-lg h-[100px] w-[200PX] bg-white text-center py-5">
              <p className="font-bold text-black">Finance </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>
            <div className="border rounded-lg h-[100px] w-[200PX] bg-white text-center py-5">
              <p className="font-bold text-black">Customer Support </p>
              <p className="text-gray-300"> 47 Jobs </p>
            </div>
          </div>
        </div>
        <br />
        <div className="text-center font-Montserrat ">
          <h4 className="font-bold">Find Jobs With 3 Easy Steps</h4>
          <p>Lorem ipsum dolor sit amet consectetur, </p>
          <p> adipisicing elit. Labore, mollitia?</p>
        </div>

        {/*Find A Job 3 Easy Steps. */}
        <div className="grid grid-cols-2 py-24">
          <div className="px-48">
            <img src="malemodel2.png" alt="" className="w-72" />
            <div className="border rounded-lg relative bottom-40 right-20 text-white font-Montserrat text-center shadow-lg  bg-brainwaveNavy w-48 h-24">
              <p className="text-gray-400 text-[10px] py-3">New Invitation!</p>
              <h5 className="font-bold text-[14px]">
                Interview invitation at Greener
              </h5>
            </div>
          </div>
          <div>
            <div className="font-Montserrat py-12">
              <h3 className="font-bold">Search for a job</h3>
              <p> adipisicing elit. Labore, mollitia?</p>
            </div>
            <div className="font-Montserrat py-12">
              <h3 className="font-bold">Search for a job</h3>
              <p> adipisicing elit. Labore, mollitia?</p>
            </div>
            <div className="font-Montserrat">
              <h3 className="font-bold">Search for a job</h3>
              <p> adipisicing elit. Labore, mollitia?</p>
            </div>
          </div>
        </div>

        {/*Featured Jobs.*/}
        <div className=" text-left px-24 font-Montserrat">
          <h4 className="font-bold">Featured jobs</h4>
          <p>With lots of unique blocks,</p>
          <p>you can easily build a page without coding.</p>
        </div>
        <div className="font-Montserrat text-center grid grid-cols-4 px-24 py-10">
          <div className="border rounded-md w-32 h-48 ">
            <p className="text-green-700 font-semibold text-[12px]">
              Full-time
            </p>
            <p className="font-semibold text-[12px]">Senior Software </p>
            <p className="text-[12px] font-semibold">Engineer</p>
            <p className="text-[10px]">New York, USA</p>
            <p className="text-[10px] font-semibold">Dorfus</p>
          </div>
          <div className="border rounded-md w-32 h-48 ">
            <p className="text-green-700 font-semibold text-[12px]">
              Full-time
            </p>
            <p className="font-semibold text-[12px]">Senior Software </p>
            <p className="text-[12px] font-semibold">Engineer</p>
            <p className="text-[10px]">New York, USA</p>
            <p className="text-[10px] font-semibold">Dorfus</p>
          </div>
          <div className="border rounded-md w-32 h-48 ">
            <p className="text-green-700 font-semibold text-[12px]">
              Full-time
            </p>
            <p className="font-semibold text-[12px]">Senior Software </p>
            <p className="text-[12px] font-semibold">Engineer</p>
            <p className="text-[10px]">New York, USA</p>
            <p className="text-[10px] font-semibold">Dorfus</p>
          </div>
          <div className="border rounded-md w-32 h-48 ">
            <p className="text-green-700 font-semibold text-[12px]">
              Full-time
            </p>
            <p className="font-semibold text-[12px]">Senior Software </p>
            <p className="text-[12px] font-semibold">Engineer</p>
            <p className="text-[10px]">New York, USA</p>
            <p className="text-[10px] font-semibold">Dorfus</p>
          </div>
        </div>
        {/*News That Helps*/}
        <div className="font-Montserrat text-center ">
          <h4 className="font-bold">News that helps</h4>
          <p>With lots of unique blocks, you can easily build a page</p>
          <p>without coding. Build your next landing page.</p>
        </div>
        <div className="grid grid-cols-3 px-24 py-10 font-Montserrat">
          <div className="border rounded bg-white w-72">
            <img src="image1.png" alt="" className="h-64 w-72" />
            <p className="text-[10px] px-5">Career</p>
            <p className="font-bold text-center">
              How to win any job you want.
            </p>
            <p className="font-bold text-center">Get started with 5 steps.</p>
          </div>
          <div className="border rounded bg-white w-72">
            <img src="image2.png" alt="" className="h-64 w-72" />
            <p className="text-[10px] px-5">Career</p>
            <p className="font-bold text-center">
              How to win any job you want.
            </p>
            <p className="font-bold text-center">Get started with 5 steps.</p>
          </div>
          <div className="border rounded bg-white w-72">
            <img src="image3.png" alt="" className="h-64 w-72" />
            <p className="text-[10px] px-5">Career</p>
            <p className="font-bold text-center">
              How to win any job you want.
            </p>
            <p className="font-bold text-center">Get started with 5 steps.</p>
          </div>
        </div>
      </main>
      <footer className="border bg-brainwaveNavy font-Montserrat font-medium text-center py-20 text-white px-5">
        <div className="grid grid-cols-5">
          <div>
            <img src="logo.png" alt="" className="bg-white py-1 px-5" />
            <p>
              With lots of unique blocks, you can easily build a page without
              coding. Build your next landing page.
            </p>
          </div>

          <div>
            <p className="font-bold">Company</p>
            <p>About us</p>
            <p>Contact us</p>
            <p>Careers</p>
            <p>Press</p>
          </div>

          <div>
            <p className="font-bold">Product</p>
            <p>Features</p>
            <p>Pricing</p>
            <p>News</p>
            <p>Support</p>
            <p>
              <p>Help desk</p>
            </p>
          </div>

          <div>
            <p className="font-bold">Service</p>
            <p>Digital Marketing</p>
            <p>Content Writing</p>
            <p>SEO for Business</p>
            <p>UI Design</p>
          </div>

          <div>
            <p className="font-bold">Legal</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
            <p>Return Policy</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Jobsite;
