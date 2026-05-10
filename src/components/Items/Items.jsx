import React, { useEffect, useState } from "react";

const Items = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/items")
            .then((res) => res.json())
            .then((data) => {
                setItems(data);
            });
    }, []);

    return (
        <div className="p-10">
            <h1>All Items</h1>

            {
                items.map((item) => (
                    <div
                        key={item._id}
                        style={{
                            border: "1px solid gray",
                            padding: "10px",
                            marginBottom: "10px",
                        }}
                    >
                        <h3>Name: {item.name}</h3>
                        <p>Price: {item.price}</p>
                    </div>
                ))
            }
        </div>
    );
};

export default Items;