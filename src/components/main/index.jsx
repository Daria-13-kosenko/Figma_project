import styles from "./main.module.css";
import Location from "../../assets/icon/Location.svg";
import Search from "../../assets/icon/Search.svg";
import Rectangle from "../../assets/icon/Rectangle 12.svg";
import Disney from "../../assets/icon/Disney.svg";
import Coca_cola from "../../assets/icon/Coca_cola.svg";
import Facebook from "../../assets/icon/facebook.svg";
import Microsoft from "../../assets/icon/Microsoft.svg";
import Sony from "../../assets/icon/sony.svg";
import Arrow from "../../assets/icon/arrow.svg";
import Basket from "../../assets/icon/basket.svg";
import Box from "../../assets/icon/box.svg";
import Car from "../../assets/icon/car.svg";
import Fork_knife from "../../assets/icon/fork_knife.svg";
import Message from "../../assets/icon/message.svg";
import Mult from "../../assets/icon/mult.svg";
import Patch from "../../assets/icon/patch.svg";
import Round from "../../assets/icon/round.svg";
import Sq from "../../assets/icon/Sq.svg";
import "@fontsource/raleway";

function Main() {
  return (
    <main className={styles.main}>
      {/*Один клик и работа в кармане */}
      <section className={styles.heroBox}>
        <div className={styles.hero}>
          <h2 className={styles.title}>
            Один клик <br />и работа в кармане
          </h2>
          <div className={styles.search}>
            <div className={styles.searchField}>
              <img src={Search}></img>
              <input placeholder="Должность или компания"></input>
            </div>
            <div className={styles.searchField}>
              <img src={Location}></img>
              <input placeholder="Город, Страна"></input>
            </div>
            <button className={styles.searchButton}>Поиск</button>
          </div>

          {/* Синяя фигура*/}
          <img className={styles.shape} src={Rectangle}></img>
        </div>
      </section>

      {/*Логотипы*/}
      <section className={styles.brandsSection}>
        <p className={styles.brandsP}>Помогаем найти работу:</p>
        <div className={styles.brands}>
          <img src={Disney} alt="Disney"></img>
          <img src={Facebook} alt="Facebook"></img>
          <img src={Microsoft} alt="Microsoft"></img>
          <img src={Sony} alt="Sony"></img>
          <img src={Coca_cola} alt="Coca cola"></img>
        </div>
      </section>
      {/*Работа по категориям */}
      <section className={styles.categories}>
        <h1 className={styles.categoriesTitle}>
          Работа
          <br /> по категорям
        </h1>
        <div className={styles.grid}>
          <div className={styles.categoryCard}>
            <img src={Round} alt="Round" />
            <p>Финансы</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Car}></img>
            <p>Грузоперевозки</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Sq} />
            <p>Дизайн</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Fork_knife} />
            <p>Ресторанный бизнес</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Patch} />
            <p>Медицина</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Mult} />
            <p>Мультимедиа</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Message} />
            <p>Служба поддержки</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Box} />
            <p>Менеджмент</p>
          </div>
          <div className={styles.categoryCard}>
            <img src={Basket} />
            <p>Продажи</p>
          </div>
          <div className={styles.categoryCardLast}>
            <img src={Arrow} />
            <p>Больше категорий</p>
          </div>
        </div>
      </section>

      {/*Новые вакансии */}

      <section className={styles.newVacancies}>
        <div className={styles.headline}>
          <h1>Новые вакансии</h1>
          <p>Найди работу своей мечты прямо сейчас</p>
        </div>
        <div className={styles.gridVacancies}>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Финансы</p>
            <p className={styles.pJob}>
              Менеджер по
              <br /> управлению финансами
              <br /> в крупной компании
            </p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Осака, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Sony} />
              Sony, 3 дня назад
            </p>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Продажи</p>
            <p className={styles.pJob}>
              Специалист по
              <br /> продажам
            </p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Коясан, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Facebook} />
              Facebook, 7 дней назад
            </p>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Служба поддержки</p>
            <p className={styles.pJob}>Оператор колл центра</p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Томаму, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Coca_cola} />
              CocaCola, 1 день назад
            </p>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Мультимедиа</p>
            <p className={styles.pJob}>
              Системный
              <br /> администратор
            </p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Токио, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Sony} />
              Sony, 3 дня назад
            </p>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Дизайн</p>
            <p className={styles.pJob}>
              Дизайнер интерьера в
              <br /> профессиональную
              <br /> студию в центре города
            </p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Йокогама, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Facebook} />
              Facebook, 7 дней назад
            </p>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>Грузоперевозки</p>
            <p className={styles.pJob}>
              Водитель на дальние
              <br /> дистанции
            </p>
            <p className={styles.cityJob}>
              <img src={Location}></img>Кобе, Япония
            </p>
            <p className={styles.logoJob}>
              <img src={Coca_cola} />
              CocaCola, 1 день назад
            </p>
          </div>
        </div>

        {/*Кнопка "Все вакансии" */}
        <div className={styles.vacanciesButton}>
          <button>Все вакансии</button>
        </div>
      </section>
    </main>
  );
}
export default Main;
