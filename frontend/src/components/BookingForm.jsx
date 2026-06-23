import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function BookingForm({ fetchBookings }) {
  const [formData, setFormData] = useState({
    customer_name: "",
    contact_number: "",
    email: "",
    table_number: "",
    number_of_guests: "",
    booking_date: "",
    booking_time: "",
    special_request: "",
    status: "Booked",
    advance_payment: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split("T")[0];

    if (formData.customer_name.trim() === "") {
      alert("Customer name is required");
      return;
    }
    if (!/^[0-9]{10}$/.test(formData.contact_number)) {
      alert("Contact number must be 10 digits");
      return;
    }
    if (formData.table_number <= 0) {
      alert("Table number must be greater than 0");
      return;
    }
    if (formData.number_of_guests <= 0) {
      alert("Guests must be greater than 0");
      return;
    }
    if (formData.booking_date < today) {
      alert("Past booking date is not allowed");
      return;
    }
    if (formData.advance_payment < 0) {
      alert("Advance payment cannot be negative");
      return;
    }
    try {
      await axios.post("http://localhost:5000/bookings", formData);
      toast.success("Booking added successfully");
      fetchBookings();
      setFormData({
        customer_name: "",
        contact_number: "",
        email: "",
        table_number: "",
        number_of_guests: "",
        booking_date: "",
        booking_time: "",
        special_request: "",
        status: "Booked",
        advance_payment: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
  <div className="row g-3">

    {/* Customer Name */}
    <div className="col-md-4">
      <label className="form-label">
        Customer Name
      </label>
      <input
        type="text"
        name="customer_name"
        value={formData.customer_name}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Contact Number */}
    <div className="col-md-4">
      <label className="form-label">
        Contact Number
      </label>
      <input
        type="text"
        name="contact_number"
        value={formData.contact_number}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Email */}
    <div className="col-md-4">
      <label className="form-label">
        Email
      </label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Table Number */}
    <div className="col-md-3">
      <label className="form-label">
        Table Number
      </label>
      <input
        type="number"
        name="table_number"
        value={formData.table_number}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Guests */}
    <div className="col-md-3">
      <label className="form-label">
        Guests
      </label>
      <input
        type="number"
        name="number_of_guests"
        value={formData.number_of_guests}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Date */}
    <div className="col-md-3">
      <label className="form-label">
        Booking Date
      </label>
      <input
        type="date"
        name="booking_date"
        value={formData.booking_date}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Time */}
    <div className="col-md-3">
      <label className="form-label">
        Booking Time
      </label>
      <input
        type="time"
        name="booking_time"
        value={formData.booking_time}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Special Request */}
    <div className="col-md-6">
      <label className="form-label">
        Special Request
      </label>
      <input
        type="text"
        name="special_request"
        value={formData.special_request}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Advance Payment */}
    <div className="col-md-3">
      <label className="form-label">
        Advance Payment
      </label>
      <input
        type="number"
        name="advance_payment"
        value={formData.advance_payment}
        onChange={handleChange}
        className="form-control"
      />
    </div>

    {/* Submit Button */}
    <div className="col-md-3 d-grid">
      <label className="form-label invisible">
        Button
      </label>
      <button
        type="submit"
        className="btn btn-primary"
      >
        Add Booking
      </button>
    </div>
  </div>
</form>
  );
}

export default BookingForm;