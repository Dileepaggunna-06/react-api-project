import React from "react";
import { useState, useEffect } from "react";

export default function Api() {
  return (
    <div>
      <nav style={styles.navbar}>
        <button style={styles.button}>Home</button>
        <button style={styles.button}>About</button>
        <button style={styles.button}>Contact</button>
      </nav>
      <h1 style = {styles.heading}>my protfolio web site </h1>
    </div>
  );
}
const styles = {
  navbar: {
    backgroundColor: "blue",
    color: "#fff",
    padding: "10px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  button: {
    backgroundColor: "white",
    color: "#000",
    border: "1px solid #000",
    cursor: "pointer",
    fontSize: "16px",
    width: "200px",
    margin: "10px",
    height: "45px",
    borderRadius: "30px",
  },
 buttonHover: {
    backgroundColor: "black",
 },
    heading: {
        color: "blue",
        textAlign: "center",
        fontSize: "30px",
        fontFamily: "Arial, sans-serif",
        
    }
};
