import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./AppointmentsBooked.css";

const AppointmentsBooked = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('http://localhost:9090/api/appointments/all');
      setAppointments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;

    try {
      await axios.delete(`http://localhost:9090/api/appointments/delete/${id}`);
      fetchAppointments();
    } catch (error) {
      console.error(error);
      alert('Failed to delete appointment');
    }
  };

  return (
    <div className="appointments-admin">
      <h2>Appointments Booked</h2>
      <p>Manage all tattoo appointment requests</p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Tattoo Type</th>
              <th>Message</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty">No appointments found</td>
              </tr>
            ) : (
              appointments.map((app) => (
                <tr key={app.id}>
                  <td>{app.name}</td>
                  <td>{app.email}</td>
                  <td>{app.phone}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                  <td>{app.tattooType}</td>
                  <td>{app.message}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteAppointment(app.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentsBooked;
