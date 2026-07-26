import React from "react";
import Button from "../layouts/Button";
import BlogCard from "../layouts/BlogCard";
import BlogCard1 from "../layouts/BlogCard1";
import BlogCard2 from "../layouts/BlogCard2";
import BlogCard3 from "../layouts/BlogCard3";
import BlogCard4 from "../layouts/BlogCard4";
import BlogCard5 from "../layouts/BlogCard5";
import img1 from "../assets/img/blog1.jpg";
import img2 from "../assets/img/blog2.jpg";
import img3 from "../assets/img/blog3.jpg";
import img4 from "../assets/img/blog4.jpg";
import img5 from "../assets/img/blog5.jpg";
import img6 from "../assets/img/blog6.jpg";

const Blogs = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:px-32 px-5 pt-24">
      <div className=" flex flex-col items-center lg:flex-row justify-between">
        <div>
          <h1 className=" text-4xl font-semibold text-center lg:text-start">
            Latest Post
          </h1>
          <p className=" mt-2 text-center lg:text-start">
            Explore our latest posts featuring expert insights, health tips, updates, and valuable information for your wellbeing.
          </p>
        </div>
        <div className=" mt-4 lg:mt-0">
          <Button title="Our Articles" />
        </div>
      </div>
      <div className=" my-8">
        <div className=" flex flex-wrap justify-center gap-5">
          <BlogCard img={img1} headlines="Unraveling the Mysteries of Sleep" />
          <BlogCard1 img={img2} headlines="The Heart-Healthy Diet" />
          <BlogCard2
            img={img3}
            headlines="Understanding Pediatric Vaccinations"
          />
          <BlogCard3 img={img4} headlines="Navigating Mental Health" />
          <BlogCard4 img={img5} headlines="The Importance of Regular Exercise" />
          <BlogCard5 img={img6} headlines="Skin Health 101" />
        </div>
      </div>
    </div>
  );
};

export default Blogs;
