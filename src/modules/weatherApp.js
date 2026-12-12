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
  }

  
}
