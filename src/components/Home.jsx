import React from "react";
import Button from "../layouts/Button";
import { Link } from "react-scroll";

const Home = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:px-32 px-5 text-white bg-[url('assets/img/home.png')] bg-no-repeat bg-cover opacity-90">
      <div className=" w-full lg:w-4/5 space-y-5 mt-10">
        <h1 className="text-5xl font-bold leading-tight">
          Empowering Health Choices for a Vibrant Life Your Trusted..
        </h1>
        <p>
          Your Health, Our Priority. We provide accurate, reliable, and timely diagnostic services using advanced technology and expert medical professionals. From routine health checkups to specialized laboratory tests, we are committed to delivering trusted results that empower better healthcare decisions and improve the well-being of every patient we serve.
        </p>
<p>
           <Link
                        to="services"
                        spy={true}
                        smooth={true}
                        duration={500}
                        className=" hover:text-hoverColor transition-all cursor-pointer "
                      > <Button title="See Services" /></Link>
                      </p>
       
      </div>
    </div>
  );
};

export default Home;
