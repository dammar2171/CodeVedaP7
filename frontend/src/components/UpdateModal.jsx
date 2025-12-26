import { useContext, useRef } from "react";
import { StoreContext } from "../store/Store";
import axios from "axios";

const UpdateModal = () => {
  const { showModal, setShowModal, handleUpdateData, selectedData } =
    useContext(StoreContext);

  const fullnameRef = useRef();
  const addressRef = useRef();
  const numberRef = useRef();

  if (!showModal || !selectedData) return null;

  const handleUpdate = async (e) => {
    e.preventDefault();

    handleUpdateData(selectedData.email, {
      fullname: fullnameRef.current.value,
      address: addressRef.current.value,
      number: numberRef.current.value,
    });
    await axios.put(
      `http://localhost:5000/data/updateData/${selectedData.email}`,
      {
        fullname: fullnameRef.current.value,
        address: addressRef.current.value,
        number: numberRef.current.value,
      }
    );
    alert("Data Updated Sucessfully");

    setShowModal(false);
  };

  return (
    <div className="custom-modal">
      <div className="modal-dialog">
        <div className="modal-content p-4">
          <div className="modal-header">
            <h5 className="modal-title">Update Information</h5>
            <button
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>

          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label custom-label">Full Name</label>
              <input
                type="text"
                defaultValue={selectedData.fullname}
                ref={fullnameRef}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label custom-label">Email</label>
              <input
                type="email"
                value={selectedData.email}
                disabled
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label custom-label">Address</label>
              <input
                type="text"
                defaultValue={selectedData.address}
                ref={addressRef}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label custom-label">Phone</label>
              <input
                type="text"
                defaultValue={selectedData.number}
                ref={numberRef}
                className="form-control"
              />
            </div>

            <div className="d-flex justify-content-between gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateModal;
