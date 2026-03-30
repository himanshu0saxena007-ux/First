import { useParams } from "react-router-dom";
import cars from "../data/cars";

function CarDetails() {
  const { id } = useParams();
  const car = cars.find(c => c.id == id);

  return (
    <div>
      <h1>{car.name}</h1>
      <img src={car.image} alt={car.name} />
      <p>Price: {car.price}</p>
      <p>Best luxury car with top features 🚗</p>
    </div>
  );
}

export default CarDetails;