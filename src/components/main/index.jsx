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
import Sony2 from "../../assets/icon/Sony2.svg";
import Facebook2 from "../../assets/icon/facebook2.svg";
import Cola from "../../assets/icon/Cola.svg";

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
            <p className={styles.nameJob}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="7" fill="#5182FF" />
              </svg>
              Финансы
            </p>
            <h3 className={styles.pJob}>
              Менеджер по
              <br /> управлению финансами
              <br /> в крупной компании
            </h3>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Осака, Япония
            </p>
            <div className={styles.company}>
              <img src={Sony2} />
              <p className={styles.logoJob}>Sony, 3 дня назад</p>
            </div>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>
              {" "}
              <svg
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="7.01617"
                  cy="7"
                  rx="7.01617"
                  ry="7"
                  fill="#FF51EE"
                />
              </svg>
              Продажи
            </p>
            <p className={styles.pJob}>
              Специалист по
              <br /> продажам
            </p>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Коясан, Япония
            </p>
            <div className={styles.company}>
              <img src={Facebook2} />
              <p className={styles.logoJob}>Facebook, 7 дней назад</p>
            </div>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>
              {" "}
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="7" fill="#58D94D" />
              </svg>
              Служба поддержки
            </p>
            <p className={styles.pJob}>Оператор колл центра</p>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Томаму, Япония
            </p>
            <div className={styles.company}>
              <img src={Cola} />
              <p className={styles.logoJob}>CocaCola, 1 день назад</p>
            </div>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="7" fill="#FF9051" />
              </svg>
              Мультимедиа
            </p>
            <p className={styles.pJob}>
              Системный
              <br /> администратор
            </p>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Токио, Япония
            </p>
            <div className={styles.company}>
              <img src={Sony2} />
              <p className={styles.logoJob}>Sony, 3 дня назад</p>
            </div>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>
              <svg
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="7.01617"
                  cy="7"
                  rx="7.01617"
                  ry="7"
                  fill="#F84242"
                />
              </svg>
              Дизайн
            </p>
            <p className={styles.pJob}>
              Дизайнер интерьера в
              <br /> профессиональную
              <br /> студию в центре города
            </p>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Йокогама, Япония
            </p>
            <div className={styles.company}>
              <img src={Facebook2} />{" "}
              <p className={styles.logoJob}>Facebook, 7 дней назад</p>
            </div>
          </div>
          <div className={styles.gridJob}>
            <p className={styles.nameJob}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="7" fill="#383838" />
              </svg>
              Грузоперевозки
            </p>
            <p className={styles.pJob}>
              Водитель на дальние
              <br /> дистанции
            </p>
            <p className={styles.cityJob}>
              <svg
                width="14"
                height="20"
                viewBox="0 0 14 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.5 7.01259C1.5 10.0597 3.96497 12.5252 7 12.5252C10.035 12.5252 12.5 10.0597 12.5 7.01259C12.5 3.96553 10.035 1.5 7 1.5C3.96498 1.5 1.5 3.96553 1.5 7.01259ZM5.40646e-07 7.01259C3.83941e-07 10.6222 2.72225 13.5948 6.22221 13.9824V17.2285L7.72221 17.2285V13.9883C11.2489 13.6262 14 10.6413 14 7.01259C14 3.13965 10.866 4.78225e-07 7 3.08078e-07C3.13401 1.37931e-07 7.08784e-07 3.13964 5.40646e-07 7.01259ZM3.2656 19.4659H10.5989L10.5989 17.9659H3.2656V19.4659Z"
                  fill="#939393"
                />
              </svg>
              Кобе, Япония
            </p>
            <div className={styles.company}>
              <img src={Cola} />{" "}
              <p className={styles.logoJob}>CocaCola, 1 день назад</p>
            </div>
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
