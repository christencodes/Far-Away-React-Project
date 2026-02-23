export default function Stats({ classes, itemAmount, packedAmount }) {
  return (
    <footer className={`${classes} bg-slate-400`}>
      <em>{`You have ${itemAmount} ${itemAmount > 1 ? "items" : "item"} on your list, and you already packed ${packedAmount}`}</em>
    </footer>
  );
}
