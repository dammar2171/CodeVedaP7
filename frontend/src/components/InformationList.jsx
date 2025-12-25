import { useContext } from "react";
import "../css/InformationList.css";
import { StoreContext } from "../store/Store";
function InformationList() {
  const { data, handleDeleteData, setShowModal, setSelectedData } =
    useContext(StoreContext);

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
            {data.map((item, index) => (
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
                    onClick={() => {
                      handleDeleteData(item.email);
                      alert("data deleted sucessfully");
                    }}
                    className="delete-btn"
                  >
                    delete
                  </button>
                </div>
              </li>
            ))}
            {data.length == 0 && (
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
