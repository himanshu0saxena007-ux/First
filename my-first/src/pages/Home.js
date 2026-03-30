import { useState } from "react";
import cars from "../data/cars";
import CarCard from "../components/CarCard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredCars = cars.filter(car =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search car..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="car-list">
        {filteredCars.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}

export default Home;