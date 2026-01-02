import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
             Our Restaurant Management System is designed to simplify and streamline daily restaurant operations. It helps manage orders, billing, inventory, staff, and customer records efficiently from a single platform. With an easy-to-use interface and reliable performance, the system reduces manual work and improves accuracy in day-to-day tasks.

This system enables restaurant owners and staff to focus more on customer service while the software handles operations smoothly. Whether it’s order processing, table management, or sales tracking, our solution ensures faster service, better organization, and improved overall productivity.
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
