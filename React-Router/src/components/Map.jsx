import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";

const Map = () => {
  const Navigate = useNavigate();

  const [currentCity, setCurrentCity] = useSearchParams();
  const lat = currentCity.get("lat");
  const lng = currentCity.get("lng");

  return (
    <div
      className={styles.mapContainer}
      onClick={() => {
        Navigate("form");
      }}
    >
      <h1>Map</h1>
      <h1>{lat}</h1>
      <h1>{lng}</h1>
    </div>
  );
};

export default Map;
