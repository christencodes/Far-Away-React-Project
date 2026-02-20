import { useState } from "react";

export default function Form({ classes, onAddItems, onDeleteItems }) {
  //* when add is pressed we submit the data in select and input field

  const [userDescription, setUserDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    const newPackingitem = {
      description: userDescription,
      quantity: quantity,
      packed: false,
      id: Date.now(),
      onDeleteItem: onDeleteItems,
    };

    onAddItems(newPackingitem);

    //move form back to initial state
    setUserDescription("");
    setQuantity(1);

    console.log(newPackingitem);
  }

  return (
    <form className={`${classes} flex flex-col gap-3`} onSubmit={handleSubmit}>
      <h3 className="">What do you need for your trip? 😛</h3>
      <section className="grid grid-cols-[auto_1fr] gap-2">
        <select
          className="p-1.5 bg-slate-200 rounded-xl text-center"
          name=""
          id=""
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        >
          {Array.from({ length: 20 }, (u, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <input
          className="p-2 bg-slate-200 rounded-xl"
          type="text"
          placeholder="Item..."
          value={userDescription}
          onChange={(e) => {
            setUserDescription(e.target.value);
          }}
        />
      </section>

      <button className="bg-green-200 p-2 rounded-xl hover:bg-green-500 transition-all duration-300 cursor-pointer">
        Add
        {/* I'm assuming when we press this we get both states and create a packingList item 🙂 */}
      </button>
    </form>
  );
}
