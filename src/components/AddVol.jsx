import axios from "axios";
import React, { useState } from "react";
import NaviBar from "./NaviBar";


const AddVol = () => {

  const [input, changeInput] = useState({
    volunteerId: "",
    fullName: "",
    department: "",
    yearOfStudy: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    bloodGroup: "",
    campName: "",
    hoursCompleted: "",
    unitNumber: ""
  });

  const inputHandler = (event) => {
    changeInput({
      ...input,
      [event.target.name]: event.target.value
    });
  };

  const readValues = () => {

    console.log(input);

    axios
      .post("http://localhost:3000/add-vol", input)
      .then((response) => {
        alert("Volunteer Added Successfully");
        console.log(response.data);

        changeInput({
          volunteerId: "",
          fullName: "",
          department: "",
          yearOfStudy: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          gender: "",
          address: "",
          bloodGroup: "",
          campName: "",
          hoursCompleted: "",
          unitNumber: ""
        });

      })
      .catch((error) => {
        console.log(error);
        alert("Failed to Add Volunteer");
      });

  };

  return (
    <div>
<NaviBar/>
     

      <div className="container mt-4">
        <div className="row">
          <div className="col-12">

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Volunteer ID</label>
                <input type="text" className="form-control" name="volunteerId" value={input.volunteerId} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" name="fullName" value={input.fullName} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Department</label>
                <input type="text" className="form-control" name="department" value={input.department} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Year of Study</label>
                <input type="text" className="form-control" name="yearOfStudy" value={input.yearOfStudy} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" name="email" value={input.email} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input type="text" className="form-control" name="phone" value={input.phone} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input type="date" className="form-control" name="dateOfBirth" value={input.dateOfBirth} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Gender</label>
                <input type="text" className="form-control" name="gender" value={input.gender} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input type="text" className="form-control" name="address" value={input.address} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Blood Group</label>
                <input type="text" className="form-control" name="bloodGroup" value={input.bloodGroup} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Camp Name</label>
                <input type="text" className="form-control" name="campName" value={input.campName} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Hours Completed</label>
                <input type="text" className="form-control" name="hoursCompleted" value={input.hoursCompleted} onChange={inputHandler} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Unit Number</label>
                <input type="text" className="form-control" name="unitNumber" value={input.unitNumber} onChange={inputHandler} />
              </div>

              <div className="col-12 text-center">
                <button className="btn btn-success" onClick={readValues}>
                  Add Volunteer
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default AddVol;