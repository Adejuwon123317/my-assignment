import "./Products.css";

function Products() {
  const glosses = [
    { name: "Rolex Submariner", price: "$15,000" },
    { name: "Patek Philippe Nautilus", price: "$16,000" },
    { name: "Audemars Piguet Royal Oak", price: "$16,500" },
  ];

  return (
    <section id="products" className="products">
      <h2>Our Ade's collection</h2>
      <ul>
        {glosses.map((gloss, index) => (
          <li key={index}>
            <span>{gloss.name}</span> <span>{gloss.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Products;