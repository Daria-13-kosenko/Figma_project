import styles from "./footer.module.css";
import CoolJobIcon from "../../assets/icon/Cooljob.svg";
import In from "../../assets/icon/in.svg";
import G from "../../assets/icon/g.svg";
import Face from "../../assets/icon/face.svg";
import Tweet from "../../assets/icon/twee.svg";
import "@fontsource/raleway";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.headleCity}>
        <h1>Популярные города</h1>
        <div className={styles.cities}>
          <ul className={styles.city}>
            <li>Осака</li>
            <li>Коясан</li>
            <li>Токио</li>
            <li>Хаконэ</li>
            <li>Наэба</li>
            <li>Томаму</li>
            <li>Йокогама</li>
            <li>Нагоя</li>
            <li>Саппоро</li>
            <li>Кобе</li>
          </ul>
        </div>
        <div className={styles.logoCity}>
          <div>
            <img src={CoolJobIcon} />
          </div>
          <div className={styles.socMedia}>
            <img src={In} />
            <img src={G} />
            <img src={Tweet} />
            <img src={Face} />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
