import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="card">
      <img src={car.image} alt={car.name} />
      <h3>{car.name}</h3>
      <p>{car.price}</p>

      <Link to={`/car/${car.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}