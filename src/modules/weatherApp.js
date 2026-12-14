import { ApiRequester } from "./apiRequester.js";

export class WeatherApp {
  #weatherForm;
  #currentAddress;
  #currentCondition;
  #currentIcon;
  #currentTemp;
  #currentFeel;
  #currentHumi;
  #currentWind;
  #currentDew;
  #mon;
  #tue;
  #wed;
  #thu;
  #fri;
  #sat;
  #sun;

  constructor() {
    this.#weatherForm = document.querySelector(".weather-form");

    this.#currentAddress = document.querySelector(".current-address");

    this.#currentCondition = document.querySelector(".current-condition");

    this.#currentIcon = document.querySelector(".current-icon");

    this.#currentTemp = document.querySelector(".current-temp h3");

    this.#currentFeel = document.querySelector(".current-feel h3");

    this.#currentHumi = document.querySelector(".current-humi h3");

    this.#currentWind = document.querySelector(".current-wind h3");

    this.#currentDew = document.querySelector(".current-dew h3");

    this.#bindEvents();
  }

  #bindEvents() {
    this.#weatherForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const formData = new FormData(event.target);

      const localizationToSearch = formData.get("localization");

      const localizationObj =
        await ApiRequester.requestApiPromise(localizationToSearch);

      console.log(localizationObj);
    });
  }
}
