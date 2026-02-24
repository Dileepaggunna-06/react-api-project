import React from "react";
import { useState, useEffect } from "react";
import cart from "./assets/cart.jpg";

export default function Api2() {
    const [product, setProduct] = useState([]);
    useEffect (() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => setProduct(data))
    },[])
return (
    <>
        <nav style={styles.navbar}>
            <div>
                <button style={styles.body}></button>
            </div>
            <div>
                <button style={styles.button}>login</button>
                <button style={styles.button}>signup</button>
            </div>
        </nav>
        <div style={styles}>
            <h2 style={styles.jupe}> welcome to Dileep Shopping Cart</h2>
            <div style = {styles.productContainer}>
                {
                    product.map(product => {
                        return (
                            <div style={styles.product} key={product.id}>
                                <h3 style = {styles.productTitle}>{product.title}</h3>
                                <img style={styles.productImage} src={product.image} alt={product.title} />
                                <div style={styles.buy}> 
                                <p style={styles.productPrice}>${product.price} <button style={styles.buyButton}>buy</button></p> </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
         
    </>
)

}
const styles = {
    body : {
        backgroundImage: `url(${cart})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        margin: 0,
        padding: 60,
    },
    navbar: {
        backgroundColor: "blue",
        color: "#fff",
        padding: "10px",
        display: "flex",
        justifyContent: "space-between",
    },
    button: {
        backgroundColor: "white",
        color: "#000",
        border: "1px solid #000",
        cursor: "pointer",
        fontSize: "16px",
        width: "100px",
        margin: "10px",
        height: "45px",
        borderRadius: "30px",
    },      
        buttonHover: {  
        backgroundColor: "black",
        },
    product: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "10px",
    margin: "10px",
    width: "220px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
},
    productTitle: {
        fontSize: "18px",
        fontWeight: "bold",
    },
    productDescription: {
        fontSize: "14px",
        color: "#555",
    },
    productPrice: {
        fontSize: "16px",
        color: "green",
    }   ,
    productContainer: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
    },
    productImage: {
        width: "100%",
        height: "150px",
        objectFit: "contain",

    },  
    jupe : {
        textAlign: "center",
        fontSize: "30px",
        fontFamily: "Arial, sans-serif",
        color: "blue",
    },
    buy: {
        display: "flex",
        justifyContent: "center",
        
        gap: "10px",
        
    },
    buyButton: {
        backgroundColor: "blue",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        fontSize: "16px",
        padding: "10px 20px",
        borderRadius: "30px",
        marginLeft: "100px",
    },


}
