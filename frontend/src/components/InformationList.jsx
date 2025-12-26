import { useContext } from "react";
import "../css/InformationList.css";
import axios from "axios";
import { StoreContext } from "../store/Store";
function InformationList() {
  const { fetchedData, handleDeleteData, setShowModal, setSelectedData } =
    useContext(StoreContext);

  const handleDeleteBtn = async (email) => {
    await axios.delete(`http://localhost:5000/data/deleteData/${email}`);
    handleDeleteData(email);
    alert("data deleted sucessfully");
  };

  const handleUpdateBtn = (item) => {
    setSelectedData(item);
    setShowModal(true);
  };
  return (
    <>
      <section>
        <div className="list-container">
          <ul className="list-group">
            <li className="list-group-item d-flex gap-2">
              <span> FullName</span> | <span>Email</span> | <span>Address</span>{" "}
              |<span>Number</span> | <span>Action</span>
            </li>
            {fetchedData.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.fullname} |{item.email} | {item.address} | {item.number} |{" "}
                <div className="d-flex gap-3">
                  <button
                    onClick={() => handleUpdateBtn(item)}
                    className="update-btn"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDeleteBtn(item.email)}
                    className="delete-btn"
                  >
                    delete
                  </button>
                </div>
              </li>
            ))}
            {fetchedData.length == 0 && (
              <li className="list-group-item">
                <h3 className="text-danger">No data found!!</h3>
              </li>
            )}
          </ul>
        </div>
      </section>
      {}
    </>
  );
}

export default InformationList;
