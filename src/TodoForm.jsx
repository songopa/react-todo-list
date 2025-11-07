import { useState } from "react";

export default function TodoForm({ addTodo }) {
    const [newItem, setNewItem] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        if (newItem === "") return
        addTodo(newItem)
        setNewItem("")
    }


    return (
        <form className="new-item-form"
            onSubmit={handleSubmit}
        >
            <div className="form-row">
                <label htmlFor="item-name">New Item</label>
                <input type="text" id="item-name" value={newItem}
                    onChange={e => setNewItem(e.target.value)}
                />
            </div>
            <button className="btn" type="submit">Add Item</button>
        </form>
    )
}