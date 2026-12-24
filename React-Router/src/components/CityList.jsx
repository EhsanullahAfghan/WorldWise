import styles from "./City.module.css";
import Cityitem from "./Cityitem";
import Spinner from "./Spinner";
import Message from "./Message";

const CityList = ({ cities, Loading }) => {
  if (Loading) return <Spinner />;

  if (!cities.length)
    return (
      <Message message="Add your first city by clicking on a city o the map" />
    );

  return (
    <div className={styles.city}>
      {cities.map((city) => (
        <Cityitem city={city} key={city.id} />
      ))}
    </div>
  );
};

export default CityList;
