import "../css/InformationList.css";
function InformationList() {
  return (
    <section>
      <div className="list-container">
        <ul className="list-group">
          <li className="list-group-item">
            An item{" "}
            <div className="d-flex gap-3">
              <button className="update-btn">Update</button>
              <button className="delete-btn">delete</button>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default InformationList;
