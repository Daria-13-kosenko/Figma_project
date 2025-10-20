import styles from "./main.module.css";
import Location from "../../assets/icon/Location.svg";
import Search from "../../assets/icon/Search.svg";
import Rectangle from "../../assets/icon/Rectangle 12.svg";

function Main() {
  return (
    <div className={styles.header_low}>
      <h2>Один клик и работа в кармане</h2>
      <div className={styles.search}>
        <img src={Location}></img>
        <input placeholder="Должность или компания"></input>
        <img src={Search}></img>
        <input placeholder="Город, Страна"></input>
        <button>Поиск</button>
      </div>
      <img className={styles.shape} src={Rectangle}></img>
    </div>
  );
}
export default Main;
