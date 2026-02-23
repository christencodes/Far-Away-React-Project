import PackingItem from "./PackingItem";
import { useState } from "react";

export default function PackingList({
  classes,
  pItems,
  addPacked,
  removePacked,
  updateItem,
  clearList,
}) {
  let sortedItems;

  // const setPacked = (id) => {};
  // This is for sorting
  const [sort, setSort] = useState("input");

  if (sort === "input") {
    sortedItems = pItems.slice().sort((a, b) => a.id - b.id);
  }

  if (sort === "description") {
    sortedItems = pItems
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  }

  if (sort === "packed") {
    sortedItems = pItems
      .slice()
      .sort((a, b) => Number(a.isChecked) - Number(b.isChecked));

    // sortedItems.array.forEach((element) => {
    //   console.log(element.isChecked);
    // });
  }

  return (
    <div className={classes}>
      <ul className="flex flex-col gap-2">
        {sortedItems.map((item) => (
          <PackingItem
            key={item.id}
            {...item}
            addPacked={addPacked}
            removePacked={removePacked}
            updateItem={updateItem}
          />
        ))}
      </ul>

      <div className="sorting flex gap-5 justify-between">
        {/* setting a value in select sets the default option 
        secondly, when changed we will change the state of sort to the targets value */}
        <select
          value={sort}
          onChange={(option) => setSort(option.target.value)}
        >
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        <button
          onClick={clearList}
          className="bg-red-400 font-semibold text-white px-6 py-2 rounded-xl "
        >
          Clear
        </button>
      </div>
    </div>
  );
}
