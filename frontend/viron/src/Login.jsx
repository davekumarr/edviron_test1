import React, { useState } from 'react';
import './App.css'; 
import axios from 'axios';

function MyForm() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log('Form submitted with values:', formData);
    try {
      const response = await axios.post('http://localhost:3000/login', formData,{headers:{"Content-Type":"application/json"}});
      console.log('Server response:', response.data);
    } catch (error) {
      console.error('Error occurred while submitting form:', error);
    }
    setFormData({ username: '', password: '' });
  };

  return (<>
  <h1>Login</h1>
    <form method='POST'  onSubmit={handleSubmit}>
      <label>
        Enter your username:&nbsp;&nbsp;&nbsp;
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </label>
      <br /> <br />
      <label>
        Enter your password:&nbsp;&nbsp;&nbsp;
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form></>
  
  );
}

export default MyForm;
