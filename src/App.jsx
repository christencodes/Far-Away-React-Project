import Form from "./Components/Form";
import Logo from "./Components/Logo";
import PackingList from "./Components/PackingList";
import PackingItem from "./Components/PackingItem";
import Stats from "./Components/Stats";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [packedItemAmount, setPackedItemAmount] = useState(0);

  const clearList = () => {
    const confirm = window.confirm("Do you want to clear this list? ");

    if (confirm) setItems([]);
  };

  const updateItem = (id = 0) => {
    const anotherList = items.filter((item) => item.id !== id);

    const modifiedItem = items.find((element) => element.id === id);
    console.log(anotherList);
    console.log(modifiedItem);

    setItems([...anotherList, modifiedItem]);

    // setItems((prevItems) => [
    //   ...prevItems
    //     .slice()
    //     .filter((item) => item.id === id)
    //     .map((item) => (item[prop] = condition)),
    //   ...prevItems.filter((item) => item.id !== id),
    // ]);
  };

  const removePackedItemAmount = () => {
    setPackedItemAmount((amount) => amount - 1);
  };

  const addPackedItemAmount = () => {
    setPackedItemAmount((amount) => amount + 1);
  };
  //* Derived State Example Below
  // We can derive the state without creating a new state that adds clutter
  const itemAmount = items.length;

  function handleAddItems(currentItem) {
    setItems((prevItems) => [...prevItems, currentItem]);
  }

  function handleDeleteItems(id) {
    setItems((prevItems) => prevItems.filter((items) => items.id !== id));
  }

  return (
    <div className="global h-full flex flex-col items-center justify-center">
      <div className="bg-white flex flex-col gap-6 rounded-lg p-4">
        <Logo classes={""}></Logo>
        <Form
          classes={""}
          onAddItems={handleAddItems}
          onDeleteItems={handleDeleteItems}
        ></Form>
        <PackingList
          classes={""}
          pItems={items}
          addPacked={addPackedItemAmount}
          removePacked={removePackedItemAmount}
          updateItem={updateItem}
          clearList={clearList}
        ></PackingList>
        <Stats
          classes={""}
          itemAmount={itemAmount}
          packedAmount={packedItemAmount}
        ></Stats>
      </div>
    </div>
  );
}

export default App;
