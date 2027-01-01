import React, { useState } from "react";

function App() {

    const [cart, setCart] = useState(["Headphones", "Mouse"]);

    function addProduct() {

        setCart([...cart, "Keyboard"]);

    }

    return (
        <div>

            <h1>My Shopping Cart</h1>

            <ul>

                {cart.map((product, index) => (

                    <li key={index}>{product}</li>

                ))}

            </ul>

            <button onClick={addProduct}>
                Add Keyboard
            </button>

        </div>
    );

}

export default App;