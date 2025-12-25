import Heading from "../components/Heading";
import InformationList from "../components/InformationList";
import UpdateModal from "../components/UpdateModal";

const Information = () => {
  return (
    <>
      <Heading headingValue={"Saved Information List"} />
      <InformationList />
      <UpdateModal />
    </>
  );
};
export default Information;
