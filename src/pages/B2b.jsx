import React from "react";
import { Link } from "react-router-dom";

export const B2b = () => {
  return (
    <div>
      { /*NavBar*/}
      <nav className="flex flex-wrap items-center justify-between gap-5 font-bold font-Montserrat m-5">
        <img src="logo.png" alt="" className="mr-auto h-5 w-24" />

        <ul className="hidden md:flex px-4 gap-5">
          <li>Demos</li>
          <li>Pages</li>
          <li>Support</li>
          <li>contact</li>
        </ul>
        <button className="py-2 px-4 mr-4  bg-brainwaveBlue rounded font-Montserrat font-bold">
          Get a free Quote
        </button>
      </nav>
      <br />
      <header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid cols-2">
          <div className="px-5">
            <div className="font-Montserrat font-black text-[48px] leading-tight">
              <h1 className="">Make your business</h1>
              <h1 className="">powerful with Shade.</h1>
            </div>
            <div className="text-[19px] my-5">
              <p>With lots of unique blocks, you can easily build</p>
              <p>a page without coding. Build your next</p>
              <p>consultancy website within few minutes.</p>
            </div>
            <button className="py-2 px-5 mr-4  bg-brainwaveBlue rounded my-4 font-Montserrat font-bold">
              Get A Free Quote
            </button>
          </div>

          <div>
            <img src="femalemodel.png" alt="" className="w-72 mx-10" />
          </div>
        </div>

        <div className="text-white bg-brainwaveNavy h-12 p-3 text-center">
          Interested how our software works for you? Watch our 1 minute video
        </div>
      </header>

      <main>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 py-10">
          <div className="font-Montserrat font-bold px-5 py-10">
            <div className="text-[32px] leading-tight py-3">
              <p className="space-y-0">Experienced experts</p>
              <p className=" space-y-0">are giving advices.</p>
            </div>
            <div className="font-normal text-[19px]">
              <p>With lots of unique blocks, you can</p>
              <p> easily build a page without coding.</p>
              <p>Build your next landing page.</p>
            </div>
            <button className="py-2 px-5 mr-4  bg-brainwaveBlue rounded my-4 font-Montserrat font-bold">
              Learn how we work
            </button>
          </div>

          <img
            src="malemodel2.png"
            alt=""
            className="w-72 py-5 px-5 my-5 mx-7"
          />
          <div className="font-Montserrat px-10 mt-10">
            <div className="mb-10">
              <h3 className="font-bold">1M+</h3>
              <p>Customers visit Albino every</p>
              <small>month to get their service done.</small>
            </div>
            <div className="mb-10">
              <h3 className="font-bold">92%</h3>
              <p>Satisfaction rate comes from our</p>
              <p>awesome customers.</p>
            </div>
            <h3 className="font-bold">4.9/5.0</h3>
            <p>Average customer ratings we</p>
            <p>have got all over internet.</p>
          </div>
        </div>

        <div className="border bg-slate-200 px-10 h-92">
          <div className="flex flex-col items-center font-Montserrat py-24">
            <h5 className="font-Montserrat font-bold mb-3 text-[32px]">
              Services we offer for you
            </h5>
            <p className="text-[19px]">
              With lots of unique blocks, you can easily build a page without
            </p>
            <p className="text-[19px]">coding. Build your next landing page.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-24 px-10 font-Montserrat">
            <div>
              <h5 className="font-bold">Digital Marketing</h5>
              <img src="gadgets.svg" alt="" />
              <p> With lots of unique blocks, you can</p>
              <p>easily build a page without coding.</p>
              <p> Build your next landing page.</p>
              <a href="#">Learn More</a>
            </div>

            <div>
              <h5 className="font-bold">Business Growth</h5>
              <img src="crops.svg" alt="" />
              <p> With lots of unique blocks, you can</p>
              <p>easily build a page without coding.</p>
              <p> Build your next landing page.</p>
              <a href="#">Learn More</a>
            </div>

            <div>
              <h5 className="font-bold">Content Marketing</h5>
              <img src="class.svg" alt="" />
              <p> With lots of unique blocks, you can</p>
              <p>easily build a page without coding.</p>
              <p> Build your next landing page.</p>
              <a href="#">Learn More</a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
          <img src="man standing.png" alt="" className="h-92 px-10 py-10" />
          <div className="font-Montserrat ">
            <div className="font-bold text-[36px] my-10">
              <p className="pt-10">Reasons you should </p>
              <p className="">choose us to grow</p>
              <p className="">today.</p>
            </div>
            <div className="text-[19px]">
              <p>We share common trends and strategies for</p>
              <p>improving your rental income and making</p>
              <p>sure you stay in high demand.</p>
            </div>
            <div className="font-bold grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 py-10 my-10">
              <h6>Fully Responsive</h6>
              <h6>Beautiful Layouts</h6>
              <h6>Easy to Edit</h6>
              <h6>Google Font Included</h6>
            </div>
          </div>
        </div>

        <div className="text-center font-Montserrat">
          <h4 className="font-bold text-[36px]">How do we help you to grow?</h4>
          <p className="text-[19px]">
            With lots of unique blocks, you can easily build a page without
          </p>
          <p className="text-[19px]"> coding. Build your next landing page.</p>
        </div>

        <div className="font-Montserrat text-center">
          <h5 className="text-[36px] font-bold py-10">
            What people say about us
          </h5>
          <div className="pb-20">
            <p className="text-[19px]">
              With lots of unique blocks, you can easily build a page without
            </p>
            <p className="text-[19px]">
              {" "}
              coding. Build your next landing page.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 px-10 font-Montserrat text-center">
          <div className="aspect-square bg-slate-200 h-72 text-[12px] items-center py-20">
            <img src="Oval1.svg" alt="" />
            <p>
              “You made it so simple. My new site is so much faster and easier
              to work with than my old site.”
            </p>
            <h5 className="font-bold">Isabella Chavez</h5>
          </div>

          <div className="aspect-square bg-slate-200 h-72 text-[12px] items-center py-20">
            <img src="Oval2.png" alt="" />
            <p>
              “You made it so simple. My new site is so much faster and easier
              to work with than my old site.”
            </p>
            <h5 className="font-bold">Isabella Chavez</h5>
          </div>

          <div className="aspect-square bg-slate-200 h-72 text-[12px] text-center py-20">
            <img src="Oval3.png" alt="" />
            <p>
              “You made it so simple. My new site is so much faster and easier
              to work with than my old site.”
            </p>
            <h5 className="font-bold">Isabella Chavez</h5>
          </div>
        </div>

        <div className="border bg-brainwaveGreen py-20 my-20 font-Montserrat text-center">
          <h4 className="font-Montserrat text-[32px] font-bold">
            Ready to get started?
          </h4>
          <button className="py-2 px-5 mr-4  bg-white rounded my-4 font-Montserrat font-bold">
            Get A Free Quote
          </button>
        </div>
      </main>

      <footer className="border bg-brainwaveNavy font-Montserrat font-medium text-center py-20 text-white px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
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

export default B2b;
