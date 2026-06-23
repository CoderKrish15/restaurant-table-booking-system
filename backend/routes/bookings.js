const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all bookings
router.get("/", (req, res) => {
  const sql = "SELECT * FROM table_booking";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// CREATE booking
router.post("/", (req, res) => {
  const {
    customer_name,
    contact_number,
    email,
    table_number,
    number_of_guests,
    booking_date,
    booking_time,
    special_request,
    status,
    advance_payment
  } = req.body;

  const sql = `
    INSERT INTO table_booking (
      customer_name,
      contact_number,
      email,
      table_number,
      number_of_guests,
      booking_date,
      booking_time,
      special_request,
      status,
      advance_payment
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      customer_name,
      contact_number,
      email,
      table_number,
      number_of_guests,
      booking_date,
      booking_time,
      special_request,
      status || "Booked",
      advance_payment
    ],
    
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({
        message: "Booking added successfully"
      });
    }
  );
});

// UPDATE booking
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    customer_name,
    contact_number,
    table_number,
    number_of_guests,
    booking_date,
    booking_time,
    status,
    advance_payment
  } = req.body;

  const sql = `
    UPDATE table_booking
    SET

      customer_name = ?,
      contact_number = ?,
      table_number = ?,
      number_of_guests = ?,
      booking_date = ?,
      booking_time = ?,
      status = ?,
      advance_payment = ?

    WHERE booking_id = ?

  `;

  db.query(
    sql,
    [
      customer_name,
      contact_number,
      table_number,
      number_of_guests,
      booking_date,
      booking_time,
      status,
      advance_payment,
      id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({
        message: "Booking updated successfully"
      });
    }
  );
});

// DELETE booking
router.delete("/:id", (req, res) => {
  const bookingId = req.params.id;
  const sql = "DELETE FROM table_booking WHERE booking_id = ?";
  db.query(sql, [bookingId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    res.json({
      message: "Booking deleted successfully"
    });
  });
});

module.exports = router;