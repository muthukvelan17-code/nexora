export default function CategoryBar({ selected, onSelect }) {
  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Grocery",
    "Home",
    "Books",
    "Others",
  ];

  return (
    <div className="category-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`category-btn ${
            selected === cat ? "active" : ""
          }`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
