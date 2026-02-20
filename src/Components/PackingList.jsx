import PackingItem from "./PackingItem";

export default function PackingList({ classes, pItems }) {
  return (
    <div className={classes}>
      <ul className="flex flex-col gap-2">
        {pItems.map((item) => (
          <PackingItem key={() => Date.now()} {...item} />
        ))}
      </ul>
    </div>
  );
}
