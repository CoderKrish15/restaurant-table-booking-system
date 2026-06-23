import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import * as bootstrap from "bootstrap";

import AddModal from "./AddModal";
import EditModal from "./EditModal";
import DeleteModal from "./DeleteModal";

function BookingTable() {
  const [bookings, setBookings] = useState([]);
  const [editData, setEditData] = useState({
    booking_id: "",
    customer_name: "",
    contact_number: "",
    table_number: "",
    number_of_guests: "",
    booking_date: "",
    booking_time: "",
    status: "",
    advance_payment: "",
  });
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get("http://localhost:5000/bookings");
      setBookings(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const startEdit = (booking) => {
    setEditData({
      booking_id: booking.booking_id,
      customer_name: booking.customer_name,
      contact_number: booking.contact_number,
      table_number: booking.table_number,
      number_of_guests: booking.number_of_guests,
      booking_date: new Date(booking.booking_date).toLocaleDateString("en-CA"),
      booking_time: booking.booking_time,
      status: booking.status,
      advance_payment: booking.advance_payment,
    });
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const saveEdit = async () => {
    if (Number(editData.table_number) <= 0 || Number(editData.number_of_guests) <= 0) {
      toast.error("Table number or guests number is invalid");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/bookings/${editData.booking_id}`, editData);
      toast.success("Booking updated successfully");
      fetchBookings();

      const modalElement = document.getElementById("editModal");
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const deleteBooking = async () => {
    try {
      await axios.delete(`http://localhost:5000/bookings/${deleteId}`);
      toast.success("Booking deleted successfully");
      fetchBookings();
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const calculateHoursLeft = (date, time) => {
    const formattedDate = new Date(date).toLocaleDateString("en-CA");
    const bookingDateTime = new Date(`${formattedDate}T${time}`);
    const currentDateTime = new Date();
    const difference = bookingDateTime.getTime() - currentDateTime.getTime();
    const hours = Math.floor(difference / (1000 * 60 * 60));

    if (hours < 0) return "Completed";
    return `${hours} hrs`;
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="mb-3">
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#addBookingModal"
        >
          Add Booking
        </button>
      </div>

      <AddModal fetchBookings={fetchBookings} />
      
      <EditModal 
        editData={editData} 
        handleChange={handleChange} 
        saveEdit={saveEdit} 
      />
      
      <DeleteModal deleteBooking={deleteBooking} />

      {/* Bookings Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Contact</th>
            <th>Table</th>
            <th>Guests</th>
            <th>Booking Date</th>
            <th>Booking Time</th>
            <th>Status</th>
            <th>Advance Payment</th>
            <th>Hours Left</th>
            <th>Created Time</th>
            <th>Updated Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.booking_id}>
              <td>{booking.booking_id}</td>
              <td>{booking.customer_name}</td>
              <td>{booking.contact_number}</td>
              <td>{booking.table_number}</td>
              <td>{booking.number_of_guests}</td>
              <td>{new Date(booking.booking_date).toLocaleDateString("en-GB")}</td>
              <td>{booking.booking_time}</td>
              <td>{booking.status}</td>
              <td>₹ {booking.advance_payment}</td>
              <td>{calculateHoursLeft(booking.booking_date, booking.booking_time)}</td>
              <td>
                {new Date(booking.created_at).toLocaleString("en-IN", {
                  day: "2-digit", month: "2-digit", year: "numeric",
                  hour: "2-digit", minute: "2-digit",
                })}
              </td>
              <td>
                {new Date(booking.updated_at).toLocaleString("en-IN", {
                  day: "2-digit", month: "2-digit", year: "numeric",
                  hour: "2-digit", minute: "2-digit",
                })}
              </td>
              <td>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => startEdit(booking)}
                    data-bs-toggle="modal"
                    data-bs-target="#editModal"
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => setDeleteId(booking.booking_id)}
                    data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default BookingTable;