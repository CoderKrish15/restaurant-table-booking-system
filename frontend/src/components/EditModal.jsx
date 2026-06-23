function EditModal({ editData, handleChange, saveEdit }) {
  return (
    <div className="modal fade" id="editModal" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">Edit Booking</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div className="modal-body">
            <div className="row g-3">              
              <div className="col-md-6">
                <label className="form-label">Customer Name</label>
                <input
                  type="text"
                  name="customer_name"
                  value={editData.customer_name}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Contact Number</label>
                <input
                  type="text"
                  name="contact_number"
                  value={editData.contact_number}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Table Number</label>
                <input
                  type="number"
                  name="table_number"
                  value={editData.table_number}
                  onChange={handleChange}
                  className="form-control"
                  min="1"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Guests</label>
                <input
                  type="number"
                  name="number_of_guests"
                  value={editData.number_of_guests}
                  onChange={handleChange}
                  className="form-control"
                  min="1"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Booking Date</label>
                <input
                  type="date"
                  name="booking_date"
                  value={editData.booking_date}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Booking Time</label>
                <input
                  type="time"
                  name="booking_time"
                  value={editData.booking_time}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  value={editData.status}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Booked">Booked</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Advance Payment (₹)</label>
                <input
                  type="number"
                  name="advance_payment"
                  value={editData.advance_payment}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">
              Close
            </button>
            <button
              className="btn btn-success"
              onClick={saveEdit}
              data-bs-dismiss="modal"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditModal;