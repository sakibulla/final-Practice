import React, { useState } from "react";

const AddItem = () => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const item = {
            name,
            price,
        };

        try {
            const res = await fetch("http://localhost:3000/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(item),
            });

            const data = await res.json();

            console.log(data);

            if (data.success) {
                alert("Item Added Successfully");

                setName("");
                setPrice("");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-10">
            <h1>Add Item</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Item Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <br />
                <br />

                <button type="submit">Add Item</button>
            </form>
        </div>
    );
};

export default AddItem;