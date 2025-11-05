import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const plants = [
  {
    id: 1,
    name: "Monstera",
    price: 100000,
    category: "Indoor",
    img: "/assets/monsterra.png",
  },
  {
    id: 2,
    name: "Snake Plant",
    price: 75000,
    category: "Indoor",
    img: "/assets/snake-plant.png",
  },
  {
    id: 3,
    name: "Cactus",
    price: 50000,
    category: "Succulent",
    img: "/assets/cactus.png",
  },
  {
    id: 4,
    name: "Fern",
    price: 90000,
    category: "Outdoor",
    img: "/assets/fern.png",
  },
  {
    id: 5,
    name: "Aloe Vera",
    price: 60000,
    category: "Succulent",
    img: "/assets/aloe-vera.png",
  },
  {
    id: 6,
    name: "Peace Lily",
    price: 90000,
    category: "Indoor",
    img: "/assets/lily-peace.png",
  },
];

export default function ProductsPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const searchQuery = useSelector((state) => state.search.query.toLowerCase()); // 🔍 ambil query dari Redux

  const handleAdd = (plant) => dispatch(addToCart(plant));

  // 🔎 filter produk berdasarkan search
  const filteredPlants = plants.filter((p) =>
    p.name.toLowerCase().includes(searchQuery)
  );

  return (
    <div className="products-page container">
      <h2 className="page-title">
        {searchQuery ? `Search result for “${searchQuery}”` : "Catalog"}
      </h2>

      <div className="products-grid">
        {filteredPlants.length > 0 ? (
          filteredPlants.map((plant) => {
            const inCart = items.find((i) => i.id === plant.id);
            return (
              <div key={plant.id} className="product-card">
                <img src={plant.img} alt={plant.name} className="product-img" />
                <h4>{plant.name}</h4>
                <p className="product-price">
                  Rp {plant.price.toLocaleString()}
                </p>
                <button
                  className={`btn ${inCart ? "btn-disabled" : "btn-add"}`}
                  disabled={inCart}
                  onClick={() => handleAdd(plant)}
                >
                  {inCart ? "Added to Cart" : "Add to Cart"}
                </button>
              </div>
            );
          })
        ) : (
          <p className="no-results">No plants found for “{searchQuery}”.</p>
        )}
      </div>
    </div>
  );
}
