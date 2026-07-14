import axios from "axios";
import React, { useEffect, useState } from "react";
import NaviBar from "./NaviBar";


const ViewVol = () => {

    const [volunteer, setVolunteer] = useState([]);

    useEffect(() => {

        axios.post("http://localhost:3000/view-vol")
            .then((response) => {
                setVolunteer(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    return (
        <div>

          <NaviBar/>

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    View Volunteer Details
                </h2>

                <table className="table table-bordered table-striped table-hover">

                    <thead className="table-dark">
                        <tr>
                            <th>Sl No</th>
                            <th>Volunteer ID</th>
                            <th>Full Name</th>
                            <th>Department</th>
                            <th>Year of Study</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Date of Birth</th>
                            <th>Gender</th>
                            <th>Address</th>
                            <th>Blood Group</th>
                            <th>Camp Name</th>
                            <th>Hours Completed</th>
                            <th>Unit Number</th>
                        </tr>
                    </thead>

                    <tbody>

                        {volunteer.map((value, index) => (

                            <tr key={value._id}>

                                <td>{index + 1}</td>
                                <td>{value.volunteerId}</td>
                                <td>{value.fullName}</td>
                                <td>{value.department}</td>
                                <td>{value.yearOfStudy}</td>
                                <td>{value.email}</td>
                                <td>{value.phone}</td>
                                <td>{value.dateOfBirth}</td>
                                <td>{value.gender}</td>
                                <td>{value.address}</td>
                                <td>{value.bloodGroup}</td>
                                <td>{value.campName}</td>
                                <td>{value.hoursCompleted}</td>
                                <td>{value.unitNumber}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default ViewVol;