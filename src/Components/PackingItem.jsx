import { useState } from "react";

export default function PackingItem({
  description = "Task Description",
  quantity = "0",
  id = 0,
  packed = false,
  onDeleteItem,
  addPacked,
  removePacked,
  updateItem,
}) {
  function updatePack(condition) {
    setChecked(condition);
    condition ? addPacked() : removePacked();
    updateItem(id, packed, condition);
  }

  const [isChecked, setChecked] = useState(false);

  return (
    <form
      className={`${isChecked ? "bg-green-400" : "bg-red-400"} p-5 rounded-xl flex items-center justify-between gap-4`}
      onChange={(e) => {
        e.target.checked === true ? updatePack(true) : updatePack(false);
      }}
    >
      <section className="flex gap-4 ">
        <h3
          className={`text-white font-bold text-lg ${isChecked ? "line-through" : ""}`}
        >{`${quantity}  ${description}`}</h3>
      </section>
      <section className="flex flex-col items-center justify-center gap-2">
        <p
          onClick={() => {
            onDeleteItem(id);
          }}
          className="text-xl hover:bg-white transition duration-300"
        >
          🚮
        </p>
        <input type="checkbox" />
      </section>
    </form>
  );
}
