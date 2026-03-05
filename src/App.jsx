import React from "react";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>User Authentication System</h1>

      <div className={styles.section}>
        <Register />
        <Login />
      </div>

      <div className={styles.divider}></div>
    </div>
  );
}

export default App;
