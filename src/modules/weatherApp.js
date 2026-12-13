import { ApiRequester } from "./apiRequester.js";

export class WeatherApp {
  #weatherForm;
  #localizationInput;
  #searchBtn;
  #result;

  constructor() {
    this.#weatherForm = document.querySelector(".weather-form");

    this.#localizationInput = document.querySelector(".localization-input");

    this.#searchBtn = document.querySelector(".search-btn");

    this.#result = document.querySelector(".result");

    this.#bindEvents();
  }

  #bindEvents() {
    this.#weatherForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const formData = new FormData(event.target);

      const localizationToSearch = formData.get("localization");

      const localizationObj =
        await ApiRequester.requestApiPromise(localizationToSearch);

      if (localizationObj === "erro") {
        this.#result.textContent = localizationObj;
      } else {
        this.#result.textContent = `${localizationObj.resolvedAddress}`;
      }
    });
  }
}
