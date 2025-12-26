import { useContext, useRef } from "react";
import axios from "axios";
import "../css/Form.css";
import { StoreContext } from "../store/Store";
const Form = () => {
  const { handleInsertData } = useContext(StoreContext);
  const fullnameRef = useRef();
  const emailRef = useRef();
  const addressRef = useRef();
  const numberRef = useRef();

  const handleForm = async (e) => {
    e.preventDefault();
    const fullname = fullnameRef.current.value;
    const email = emailRef.current.value;
    const address = addressRef.current.value;
    const number = numberRef.current.value;

    await axios.post("http://localhost:5000/data/insertData", {
      fullname,
      email,
      address,
      number,
    });
    handleInsertData(fullname, email, address, number);

    alert("Data Added successfully");

    fullnameRef.current.value = "";
    emailRef.current.value = "";
    addressRef.current.value = "";
    numberRef.current.value = "";
  };

  return (
    <div className="form-container">
      <form className="custom-form" onSubmit={handleForm}>
        <div className="mb-3">
          <label htmlFor="fullname" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            ref={fullnameRef}
            className="form-control"
            id="fullname"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            ref={emailRef}
            className="form-control"
            id="exampleInputEmail1"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            type="text"
            ref={addressRef}
            className="form-control"
            id="address"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>
          <input
            type="text"
            ref={numberRef}
            className="form-control"
            id="phone"
          />
        </div>
        <div className="mb-3">
          <input type="submit" className="form-control btn btn-primary" />
        </div>
      </form>
    </div>
  );
};
export default Form;
