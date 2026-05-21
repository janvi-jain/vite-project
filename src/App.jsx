import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { useState } from "react";
import RegistrationForm from './assets/RegistrationForm'
import SearchBox from './assets/SearchBox'
import Filter from './assets/Filter'
// import Pagination from './assets/Pagination'

function App() {

  const users = [
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav@gmail.com",
      city: "Surat",
      age: 22,
      role: "Frontend Developer"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@gmail.com",
      city: "Ahmedabad",
      age: 24,
      role: "UI Designer"
    },
    {
      id: 3,
      name: "Rahul Verma",
      email: "rahul@gmail.com",
      city: "Pune",
      age: 26,
      role: "Backend Developer"
    },
    {
      id: 4,
      name: "Sneha Joshi",
      email: "sneha@gmail.com",
      city: "Delhi",
      age: 21,
      role: "Full Stack Developer"
    },
    {
      id: 5,
      name: "Karan Mehta",
      email: "karan@gmail.com",
      city: "Jaipur",
      age: 25,
      role: "Data Analyst"
    },
    {
      id: 6,
      name: "Riya Shah",
      email: "riya@gmail.com",
      city: "Chennai",
      age: 23,
      role: "UI Designer"
    },
    {
      id: 7,
      name: "Aditya Singh",
      email: "aditya@gmail.com",
      city: "Hyderabad",
      age: 27,
      role: "Frontend Developer"
    },
    {
      id: 8,
      name: "Neha Kapoor",
      email: "neha@gmail.com",
      city: "Lucknow",
      age: 22,
      role: "Backend Developer"
    },
    {
      id: 9,
      name: "Vikram Rao",
      email: "vikram@gmail.com",
      city: "Noida",
      age: 29,
      role: "Full Stack Developer"
    },
    {
      id: 10,
      name: "Ananya Desai",
      email: "ananya@gmail.com",
      city: "Bangalore",
      age: 20,
      role: "Data Analyst"
    },
    {
      id: 11,
      name: "Manav Gupta",
      email: "manav@gmail.com",
      city: "Surat",
      age: 28,
      role: "Frontend Developer"
    },
    {
      id: 12,
      name: "Pooja Nair",
      email: "pooja@gmail.com",
      city: "Ahmedabad",
      age: 24,
      role: "UI Designer"
    },
    {
      id: 13,
      name: "Yash Jain",
      email: "yash@gmail.com",
      city: "Pune",
      age: 23,
      role: "Backend Developer"
    },
    {
      id: 14,
      name: "Simran Kaur",
      email: "simran@gmail.com",
      city: "Delhi",
      age: 26,
      role: "Full Stack Developer"
    },
    {
      id: 15,
      name: "Harsh Patel",
      email: "harsh@gmail.com",
      city: "Jaipur",
      age: 21,
      role: "Data Analyst"
    },
    {
      id: 16,
      name: "Meera Iyer",
      email: "meera@gmail.com",
      city: "Chennai",
      age: 25,
      role: "UI Designer"
    },
    {
      id: 17,
      name: "Dev Malhotra",
      email: "dev@gmail.com",
      city: "Hyderabad",
      age: 30,
      role: "Frontend Developer"
    },
    {
      id: 18,
      name: "Ishita Roy",
      email: "ishita@gmail.com",
      city: "Lucknow",
      age: 22,
      role: "Backend Developer"
    },
    {
      id: 19,
      name: "Arjun Thakur",
      email: "arjun@gmail.com",
      city: "Noida",
      age: 27,
      role: "Full Stack Developer"
    },
    {
      id: 20,
      name: "Khushi Pandey",
      email: "khushi@gmail.com",
      city: "Bangalore",
      age: 20,
      role: "Data Analyst"
    }
  ];
  return (
    <section className='container py-5'>

      <div className='card shadow-lg border-0 p-4 rounded-4 mb-5'>
        <h2 className='text-center fw-bold mb-4'>
          User Registration
        </h2>

        <RegistrationForm />
      </div>

      <div className='d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4'>
        <SearchBox />
        <div className='d-flex align-items-center gap-3'>
          <Filter />

          <PerPage
            usersPerPage={usersPerPage}
            setUsersPerPage={setUsersPerPage}
            setCurrentPage={setCurrentPage}
          />
        </div>

      </div>

      <div className='table-responsive shadow rounded-4 overflow-hidden'>
        <table className='table table-hover table-bordered align-middle mb-0'>

          <thead className='table-dark text-center'>
            <tr>
              <th>Sr No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Age</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {
              currentUsers.map((user) => (
                <tr key={user.id} className='text-center'>

                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.city}</td>
                  <td>{user.age}</td>
                  <td>{user.role}</td>

                  <td>
                    <div className='d-flex justify-content-center gap-2'>
                      <button className='btn btn-warning btn-sm'>
                        Edit
                      </button>

                      <button className='btn btn-danger btn-sm'>
                        Delete
                      </button>
                    </div>
                  </td>

                </tr>
              ))
            }
          </tbody>

        </table>
      </div>
          
      {/* <Pagination/>     */}

    </section>
  )
}

export default App