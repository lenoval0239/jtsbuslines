import React from "react";
import "../styles/about.css";
import bus from "../assets/images/jtsbusline.jpg";

function About() {
  return (
    <div className="aboutPage">
      <h2>CHARTER BUS SERVICES IN SOUTHWEST SASKATCHEWAN</h2>
      <div className="container py-5">
        <div className="aboutCompany row align-items-center">
          <div className="col-md-6">
            <div className="content">
              <h1>JTS BUS LINES</h1>
              <p>
                JTS Bus Lines is a locally owned and operated company dedicated
                to providing reliable, safe, and professional transportation.
                Our hardworking team is committed to exceptional customer
                service, ensuring every trip is comfortable, punctual, and
                stress-free from start to finish.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <img
              className="aboutCompany-img img-fluid"
              src={bus}
              alt="jts bus"
            ></img>
          </div>
        </div>
      </div>
      <div className="aboutOwners"></div>
    </div>
  );
}

export default About;
