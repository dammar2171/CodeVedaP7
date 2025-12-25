import { createContext, useEffect, useReducer } from "react";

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
  }
  return newData;
};

const StoreContextProvider = ({ children }) => {
  const [data, dispatch] = useReducer(dataReducer, []);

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

  useEffect(()=>{
    
  },[])
  return (
    <StoreContext.Provider value={{ handleInsertData }}>
      {children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
