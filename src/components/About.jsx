import React from "react";
import img from "../assets/img/about.jpg";

const About = () => {
  return (
    <div className=" min-h-screen flex flex-col lg:flex-row justify-between items-center lg:px-32 px-5 pt-24 lg:pt-16 gap-5">
      <div className=" w-full lg:w-3/4 space-y-4">
        <h1 className=" text-4xl font-semibold text-center lg:text-start">About Us</h1>
        <p className=" text-justify lg:text-start">
          At our Mordern laboratory, we combine advanced diagnostic technology with experienced professionals to deliver accurate, reliable, and timely test results. Every sample is handled with precision, ensuring quality and confidence in every report.
        </p>
        <p className="text-justify lg:text-start">
          We offer a comprehensive range of laboratory tests, preventive health checkups, and home sample collection services designed to make healthcare convenient, accessible, and stress-free for individuals, families, and healthcare providers.
        </p>
        <p className="text-justify lg:text-start">
          Your health is our highest priority. With a commitment to excellence, fast turnaround times, and compassionate service, we help you make informed healthcare decisions through dependable diagnostics you can trust—every step of your wellness journey.
        </p>
      </div>
      <div className=" w-full lg:w-3/4">
        <img className=" rounded-lg" src={img} alt="img" />
      </div>
    </div>
  );
};

export default About;
