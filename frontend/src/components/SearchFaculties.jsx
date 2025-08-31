import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const SearchFaculty = () => {
    const [faculties, setFaculties] = useState([]);
    const [filteredFaculties, setFilteredFaculties] = useState([]);
    const [department, setDepartment] = useState('');
    const [empCode, setEmpCode] = useState('');

    useEffect(() => {
        const fetchFaculties = async () => {
            try {
                const response = await axios.get('http://localhost:3000/faculties');
                setFaculties(response.data.payload);
                setFilteredFaculties(response.data.payload);
            } catch (error) {
                console.error('Error fetching faculties:', error);
            }
        };

        fetchFaculties();
    }, []);

    const handleDepartmentChange = (e) => {
        const selectedDept = e.target.value;
        setDepartment(selectedDept);
        filterFaculties(selectedDept, empCode);
    };

    const handleEmpCodeChange = (e) => {
        const code = e.target.value;
        setEmpCode(code);
        filterFaculties(department, code);
    };

    const filterFaculties = (department, empCode) => {
        let filtered = faculties;

        if (department) {
            filtered = filtered.filter((faculty) => faculty.Department === department);
        }

        if (empCode) {
            filtered = filtered.filter((faculty) =>
                faculty.EmployeeCode.toLowerCase().includes(empCode.toLowerCase())
            );
        }

        setFilteredFaculties(filtered);
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
            <div className="container bg-white p-5 rounded-4 shadow w-100 mt-5" style={{ maxWidth: '1100px' }}>
                <h2 className="text-center text-primary fw-bold mb-4">🔍 Search Faculty Directory</h2>

                <div className="row g-4 mb-4">
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Filter by Department</label>
                        <select
                            className="form-select shadow-sm"
                            value={department}
                            onChange={handleDepartmentChange}
                        >
                            <option value="">All Departments</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="MECH">MECH</option>
                            <option value="CIVIL">CIVIL</option>
                            <option value="LIB">LIB</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Search by Employee Code</label>
                        <input
                            type="text"
                            className="form-control shadow-sm"
                            value={empCode}
                            onChange={handleEmpCodeChange}
                            placeholder="e.g., FAC123"
                        />
                    </div>
                </div>

                <div className="bg-primary text-white p-2 rounded text-center mb-3">
                    <h5 className="m-0">Faculty List</h5>
                </div>

                <div className="table-responsive rounded">
                    <table className="table table-striped table-bordered table-hover align-middle text-center">
                        <thead className="table-primary">
                            <tr>
                                <th>Emp. Code</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Gender</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFaculties.length > 0 ? (
                                filteredFaculties.map((faculty) => (
                                    <tr key={faculty._id}>
                                        <td>{faculty.EmployeeCode}</td>
                                        <td>{faculty.EmployeeName}</td>
                                        <td>{faculty.Email}</td>
                                        <td>{faculty.Mobile}</td>
                                        <td>{faculty.Gender}</td>
                                        <td>{faculty.Department}</td>
                                        <td>{faculty.Designation}</td>
                                        <td>
                                            <span className={`badge ${faculty.Status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                                                {faculty.Status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="text-muted">
                                        No faculty members match the criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SearchFaculty;
