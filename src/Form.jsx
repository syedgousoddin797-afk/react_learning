import { useState } from "react";

function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
  });

  let handleInputChange = (event) => {
    let fieldName = event.target.name;
    let newValue = event.target.value;

    setFormData((currData) => {
      return {...currData, [event.target.name]:event.target.value,};
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      fullName: "",
      username: "",
      password: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="fullName">Fullname: </label>
      <input
        placeholder="Enter your fullName"
        type="text"
        value={formData.fullName}
        onChange={handleInputChange}
        id="fullName"
        name="fullName"
      ></input>

      <br></br>
      <br></br>

      <label htmlFor="username">UserName: </label>
      <input
        placeholder="Enter your fullName"
        type="text"
        value={formData.username}
        onChange={handleInputChange}
        id="username"
        name="username"
      ></input>
      <br></br>
      <br></br>

      <label htmlFor="password">Password: </label>
      <input
        placeholder="Enter password"
        type="password"
        value={formData.password}
        onChange={handleInputChange}
        id="password"
        name="password"
      ></input>

      <button>submit</button>
    </form>
  );
}

export default Form;
