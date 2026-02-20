import Form from "./Components/Form";
import Logo from "./Components/Logo";
import PackingList from "./Components/PackingList";
import PackingItem from "./Components/PackingItem";
import Stats from "./Components/Stats";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);

  function handleAddItems(currentItem) {
    setItems([currentItem, ...items]);
  }

  function handleDeleteItems() {
    setItems(items.filter((item) => item.trashed !== true));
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
        <PackingList classes={""} pItems={items}></PackingList>
        <Stats classes={""}></Stats>
      </div>
    </div>
  );
}

export default App;
