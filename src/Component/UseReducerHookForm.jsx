import React, { useReducer } from "react";

export default function UseReducerHookForm() {
  const initialState = {
    name: "",
    email: "",
    password: "",
  };

  function formReducer(state, action) {

    return{
        ...state,             //previous data
        [action.field]:action.value      // updated datas 
    }

  }


//   action={
//     field: e.target.name,
//       value: e.target.value,
//   }

  const [state, dispatch] = useReducer(formReducer, initialState);

  function handleChande(e) {
    dispatch({
      field: e.target.name,
      value: e.target.value,
    });
  }
  return (
    <div>
      <h2>Reducer Form</h2>
      <input
        type="text"
        name="name"
        value={state.name}
        onChange={handleChande}
        placeholder="enter  a name"
      />
      <input
        type="email"
        name="email"
        value={state.email}
        onChange={handleChande}
        placeholder="enter  a email"
      />
      <input
        type="password"
        name="password"
        value={state.password}
        onChange={handleChande}
        placeholder="enter  a password"
      />
    </div>
  );
}
