import { useState } from "react";

export default function PackingItem({
  description = "Task Description",
  quantity = "0",
  packed = false,
  trashed = false,
  id = 0,
  onDeleteItem,
}) {
  const [isChecked, setChecked] = useState(packed);
  const [trash, setTrash] = useState(trashed);

  return (
    <form
      className={`${isChecked ? "bg-green-400" : "bg-red-400"} p-5 rounded-xl flex items-center justify-between gap-4`}
      onChange={(e) => {
        e.target.checked === true ? setChecked(true) : setChecked(false);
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
            setTrash(true);
            onDeleteItem();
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
