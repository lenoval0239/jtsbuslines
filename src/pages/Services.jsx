import React from "react";
import "../styles/services.css";

function Services() {
  return (
    <div id="Services" className="py-5 ">
      <h2>WE SERVE SOUTHWEST SASKATCHEWAN & BEYOND</h2>
      <div className="container-fluid ">
        <div className="row justify-content-center py-5 ">
          <div className="col-md-3 maplecreek mx-3 ">
            <h3>MAPLE CREEK</h3>
          </div>
          <div className="col-md-3 moosejaw mx-3">
            <h3>MOOSE JAW</h3>
          </div>
          <div className="col-md-3 regina mx-3">
            <h3>REGINA</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
