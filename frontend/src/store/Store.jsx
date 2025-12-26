import axios from "axios";
import { createContext, useEffect, useReducer, useState } from "react";

export const StoreContext = createContext();

const dataReducer = (state, action) => {
  let newData = state;
  if (action.type === "ADD_DATA") {
    newData = [
      ...state,
      {
        fullname: action.payload.fullname,
        email: action.payload.email,
        address: action.payload.address,
        number: action.payload.number,
      },
    ];
  } else if (action.type === "DELETE_DATA") {
    newData = state.filter((item) => item.email !== action.payload.email);
  } else if (action.type === "UPDATE_DATA") {
    return state.map((item) =>
      item.email === action.payload.email
        ? { ...item, ...action.payload.updatedData }
        : item
    );
  }
  return newData;
};

const StoreContextProvider = ({ children }) => {
  const [data, dispatch] = useReducer(dataReducer, []);
  const [showModal, setShowModal] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [fetchedData, setFetchedData] = useState([]);

  const handleInsertData = (fullname, email, address, number) => {
    const addData = {
      type: "ADD_DATA",
      payload: {
        fullname,
        email,
        address,
        number,
      },
    };
    dispatch(addData);
  };

  const handleDeleteData = (email) => {
    const deleteData = {
      type: "DELETE_DATA",
      payload: {
        email,
      },
    };
    dispatch(deleteData);
  };

  const handleUpdateData = (email, updatedData) => {
    const updateData = {
      type: "UPDATE_DATA",
      payload: {
        email,
        updatedData,
      },
    };
    dispatch(updateData);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/data/showData");
        setFetchedData(response.data.data);
      } catch (error) {
        console.log("Error in fetching");
      }
    };
    fetchData();
  }, [fetchedData]);
  return (
    <StoreContext.Provider
      value={{
        fetchedData,
        showModal,
        setShowModal,
        selectedData,
        setSelectedData,
        handleInsertData,
        handleDeleteData,
        handleUpdateData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
