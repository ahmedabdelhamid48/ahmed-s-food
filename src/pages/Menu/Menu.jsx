
import "./Menu.css";

const Menu = () => {
  const items = [
    { id: 1, name: "Grilled Chicken", price: "$12.99", img: "https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg" },
    { id: 2, name: "Cheese Burger", price: "$9.99", img: "https://www.themealdb.com/images/media/meals/sxysrt1468240488.jpg" },
    { id: 3, name: "Pasta Alfredo", price: "$11.50", img: "https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg" },
    { id: 4, name: "Fresh Salad", price: "$7.50", img: "https://www.themealdb.com/images/media/meals/wvpvsu1511786158.jpg" },
    { id: 5, name: "Pizza Margherita", price: "$10.99", img: "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg" },
    { id: 6, name: "Beef Steak", price: "$15.99", img: "https://www.themealdb.com/images/media/meals/1529444830.jpg" },
    { id: 7, name: "Fish Fry", price: "$13.50", img: "https://www.themealdb.com/images/media/meals/uwxusv1487344500.jpg" },
    { id: 8, name: "Chocolate Cake", price: "$6.50", img: "https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg" },
    { id: 9, name: "Strawberry Milkshake", price: "$4.99", img: "https://www.themealdb.com/images/media/meals/rtwwvv1511799504.jpg" },
  ];

  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Menu</h1>
      <div className="menu-grid">
        {items.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.img} alt={item.name} className="menu-img" />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
