const Heading = ({ headingValue }) => {
  return (
    <h1
      className="text-center pt-4"
      style={{ background: "#0f172a", color: "white", marginBottom: "0px" }}
    >
      {headingValue}
    </h1>
  );
};
export default Heading;
