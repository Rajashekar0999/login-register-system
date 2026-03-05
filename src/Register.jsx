import React, { useState } from "react";
import axios from "axios";
import styles from "./Register.module.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    axios
      .post("http://localhost:5000/register", {
        name: name,
        email: email,
        password: password,
      })
      .then((res) => {
        alert(res.data);
      });
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Register</h2>

        <input
          className={styles.input}
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className={styles.input}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className={styles.button} onClick={handleRegister}>
          Register
        </button>

        <p className={styles.loginText}>
          Already have account? <span className={styles.link}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
