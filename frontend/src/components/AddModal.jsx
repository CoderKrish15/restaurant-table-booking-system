import BookingForm from "./BookingForm";

function AddModal({ fetchBookings }) {
  return (
    <div className="modal fade" id="addBookingModal" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add Booking</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div className="modal-body">
            <BookingForm fetchBookings={fetchBookings} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddModal;