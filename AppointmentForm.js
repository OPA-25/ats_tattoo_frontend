import React, { useState } from 'react';
import axios from 'axios';
import "./AppointmentForm.css";

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        tattooType: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:9090/api/appointments/book', formData);
            alert('Appointment booked successfully!');
            setFormData({
                name: '',
                email: '',
                phone: '',
                date: '',
                time: '',
                tattooType: '',
                message: ''
            });
        } catch (error) {
            console.error(error);
            alert('Something went wrong!');
        }
    };

    return (
       <form onSubmit={handleSubmit} className="appointment-form ink-theme">
    <h2>Book Your Tattoo Session</h2>
    <p>Secure your slot with our professional artists</p>

    <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
    <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
    <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
    <input name="date" type="date" value={formData.date} onChange={handleChange} required />
    <input name="time" type="time" value={formData.time} onChange={handleChange} required />
    <input name="tattooType" placeholder="Tattoo Type" value={formData.tattooType} onChange={handleChange} />
    <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange}></textarea>

    <button type="submit">Book Appointment</button>
</form>

    );
};

export default AppointmentForm;
