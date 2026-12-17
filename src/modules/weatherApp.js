import { ApiRequester } from "./apiRequester.js";

const WEATHER_ICONS = {
  "clear-day": "\u{2600}\u{FE0F}", // ☀️
  "clear-night": "\u{1F319}", // 🌙
  "partly-cloudy-day": "\u{26C5}", // ⛅
  "partly-cloudy-night": "\u{2601}\u{FE0F}", //
  cloudy: "\u{2601}\u{FE0F}", //
  rain: "\u{1F327}\u{FE0F}", //
  thunder: "\u{26A1}", // ⚡
  "thunder-rain": "\u{26C8}\u{FE0F}", // ⛈️
  "thunder-showers-day": "\u{26C8}\u{FE0F}", // ⛈️
  "thunder-showers-night": "\u{26C8}\u{FE0F}", //
  "showers-day": "\u{1F326}\u{FE0F}", //
  "showers-night": "\u{1F327}\u{FE0F}", //
  snow: "\u{2744}\u{FE0F}", // ❄️
  "snow-showers-day": "\u{1F328}\u{FE0F}", // 🌨️
  "snow-showers-night": "\u{1F328}\u{FE0F}", // 🌨️
  hail: "\u{1F9CA}", //
  wind: "\u{1F4A8}", // 💨
  fog: "\u{1F32B}\u{FE0F}", // 🌫️
  default: "\u{1F324}\u{FE0F}", // 🌤️
};
const WEATHER_COLORS = {
  "clear-day": "linear-gradient(160deg, #1e3c72 0%, #2a5298 45%, #56ccf2 100%)",
  "clear-night":
    "linear-gradient(180deg, #090d16 0%, #162238 55%, #243b55 100%)",
  "partly-cloudy-day":
    "linear-gradient(160deg, #3a7bd5 0%, #6bb5ff 60%, #f3d098 100%)",
  "partly-cloudy-night":
    "linear-gradient(170deg, #141e30 0%, #243b55 60%, #3b4d63 100%)",
  cloudy: "linear-gradient(165deg, #4b5d67 0%, #6e8594 55%, #9cb0bd 100%)",
  rain: "linear-gradient(175deg, #1f2d3a 0%, #334d5c 50%, #486b7a 100%)",
  thunder: "linear-gradient(170deg, #14151f 0%, #2b2840 55%, #4a4563 100%)",
  "thunder-rain":
    "linear-gradient(170deg, #14151f 0%, #2b2840 55%, #4a4563 100%)",
  "thunder-showers-day":
    "linear-gradient(170deg, #1f2336 0%, #383c59 55%, #5c6282 100%)",
  "thunder-showers-night":
    "linear-gradient(170deg, #0d0e14 0%, #1e1c2e 55%, #34304a 100%)",
  "showers-day":
    "linear-gradient(165deg, #2c4c69 0%, #4b79a1 55%, #7ba4c7 100%)",
  "showers-night":
    "linear-gradient(175deg, #121c26 0%, #233647 55%, #375169 100%)",
  snow: "linear-gradient(160deg, #7492b5 0%, #acc4de 50%, #e6f0fa 100%)",
  "snow-showers-day":
    "linear-gradient(160deg, #7492b5 0%, #acc4de 50%, #e6f0fa 100%)",
  "snow-showers-night":
    "linear-gradient(170deg, #1c2836 0%, #35495e 55%, #58728c 100%)",
  wind: "linear-gradient(150deg, #2193b0 0%, #48b1bf 55%, #8de0e6 100%)",
  fog: "linear-gradient(180deg, #636e72 0%, #95a5a6 55%, #cfd8dc 100%)",
  default: "linear-gradient(160deg, #2980b9 0%, #6dd5fa 100%)",
};

export class WeatherApp {
  #currentInfo;
  #currentScale;
  #background;
  #weatherForm;
  #autoLocBtn;
  #celsiusBtn;
  #fahrenheitBtn;
  #currentWeather;
  #currentAddress;
  #currentCondition;
  #currentIcon;
  #currentTemp;
  #currentFeel;
  #currentHumi;
  #currentWind;
  #currentDew;
  #weekDays;
  #mon;
  #tue;
  #wed;
  #thu;
  #fri;
  #sat;
  #sun;

  constructor() {
    this.#currentInfo = undefined;

    this.#currentScale = "F";

    this.#background = document.querySelector("body");

    this.#background.style.background = WEATHER_COLORS.default;

    this.#weatherForm = document.querySelector(".weather-form");

    this.#autoLocBtn = document.querySelector(".auto-loc");

    this.#celsiusBtn = document.querySelector(".cel");

    this.#fahrenheitBtn = document.querySelector(".fah");

    this.#currentAddress = document.querySelector(".current-address");

    this.#currentCondition = document.querySelector(".current-condition");

    this.#currentIcon = document.querySelector(".current-icon");

    this.#currentTemp = document.querySelector(".current-temp h3");

    this.#currentFeel = document.querySelector(".current-feel h3");

    this.#currentHumi = document.querySelector(".current-humi h3");

    this.#currentWind = document.querySelector(".current-wind h3");

    this.#currentDew = document.querySelector(".current-dew h3");

    this.#currentWeather = document.querySelector(".current-weather");

    this.#currentWeather.style.display = "none";

    this.#weekDays = document.querySelector(".week-days");

    this.#weekDays.style.display = "none";

    this.#mon = document.querySelector(".mon h3");

    this.#tue = document.querySelector(".tue h3");

    this.#wed = document.querySelector(".wed h3");

    this.#thu = document.querySelector(".thu h3");

    this.#fri = document.querySelector(".fri h3");

    this.#sat = document.querySelector(".sat h3");

    this.#sun = document.querySelector(".sun h3");

    this.#bindEvents();
  }

  #celsiusToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9) / 5 + 32;
    return Number(fahrenheit.toFixed(1));
  }

  #changeCurrentInfoToFahrenheit() {
    this.#currentInfo.currentConditions.temp = this.#celsiusToFahrenheit(
      this.#currentInfo.currentConditions.temp,
    );

    this.#currentInfo.currentConditions.feelslike = this.#celsiusToFahrenheit(
      this.#currentInfo.currentConditions.feelslike,
    );

    this.#currentInfo.currentConditions.dew = this.#celsiusToFahrenheit(
      this.#currentInfo.currentConditions.dew,
    );

    this.#currentInfo.days.forEach((day) => {
      day.tempmin = this.#celsiusToFahrenheit(day.tempmin);
      day.tempmax = this.#celsiusToFahrenheit(day.tempmax);
    });
  }

  #changeScaleToFahrenheit() {
    this.#currentScale = "F";
  }

  #fahrenheitToCelsius(fahrenheit) {
    const celsius = (fahrenheit - 32) * (5 / 9);
    return Number(celsius.toFixed(1));
  }

  #changeCurrentInfoToCelsius() {
    this.#currentInfo.currentConditions.temp = this.#fahrenheitToCelsius(
      this.#currentInfo.currentConditions.temp,
    );

    this.#currentInfo.currentConditions.feelslike = this.#fahrenheitToCelsius(
      this.#currentInfo.currentConditions.feelslike,
    );

    this.#currentInfo.currentConditions.dew = this.#fahrenheitToCelsius(
      this.#currentInfo.currentConditions.dew,
    );

    this.#currentInfo.days.forEach((day) => {
      day.tempmin = this.#fahrenheitToCelsius(day.tempmin);
      day.tempmax = this.#fahrenheitToCelsius(day.tempmax);
    });
  }

  #changeScaleToCelsius() {
    this.#currentScale = "C";
  }

  #checkScaleForResponse() {
    if (this.#currentScale === "F") return;

    if (this.#currentScale === "C") {
      this.#changeCurrentInfoToCelsius();
    }
  }

  async #searchLocalization(localizationToSearch) {
    try {
      this.#currentInfo =
        await ApiRequester.requestApiPromise(localizationToSearch);

      this.#checkScaleForResponse();

      this.#displayWeather();
    } catch (e) {
      alert("Localization not found!");
    }
  }

  #displayWeather() {
    this.#currentWeather.style.display = "";
    this.#weekDays.style.display = "";

    this.#background.style.background =
      WEATHER_COLORS[this.#currentInfo.currentConditions.icon];

    this.#currentAddress.textContent = this.#currentInfo.resolvedAddress;

    this.#currentCondition.textContent =
      this.#currentInfo.currentConditions.condition;

    this.#currentIcon.textContent =
      WEATHER_ICONS[this.#currentInfo.currentConditions.icon];

    this.#currentTemp.textContent = this.#currentInfo.currentConditions.temp;

    this.#currentFeel.textContent =
      this.#currentInfo.currentConditions.feelslike;

    this.#currentHumi.textContent =
      this.#currentInfo.currentConditions.humidity;

    this.#currentWind.textContent =
      this.#currentInfo.currentConditions.windspeed;

    this.#currentDew.textContent = this.#currentInfo.currentConditions.dew;

    this.#displayWeek();
  }

  #displayWeek() {
    this.#mon.textContent = `${this.#currentInfo.days[0].tempmin} | ${this.#currentInfo.days[0].tempmax}`;

    this.#tue.textContent = `${this.#currentInfo.days[1].tempmin} | ${this.#currentInfo.days[1].tempmax}`;

    this.#wed.textContent = `${this.#currentInfo.days[2].tempmin} | ${this.#currentInfo.days[2].tempmax}`;

    this.#thu.textContent = `${this.#currentInfo.days[3].tempmin} | ${this.#currentInfo.days[3].tempmax}`;

    this.#fri.textContent = `${this.#currentInfo.days[4].tempmin} | ${this.#currentInfo.days[4].tempmax}`;

    this.#sat.textContent = `${this.#currentInfo.days[5].tempmin} | ${this.#currentInfo.days[5].tempmax}`;

    this.#sun.textContent = `${this.#currentInfo.days[6].tempmin} | ${this.#currentInfo.days[6].tempmax}`;
  }

  #bindEvents() {
    this.#weatherForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(event.target);

      const localizationToSearch = formData.get("localization");

      this.#weatherForm.reset();

      this.#searchLocalization(localizationToSearch);
    });

    this.#autoLocBtn.addEventListener("click", () => {
      if (!navigator.geolocation) return;

      navigator.geolocation.getCurrentPosition((position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        this.#searchLocalization(`${latitude}, ${longitude}`);
      });
    });

    this.#celsiusBtn.addEventListener("click", () => {
      if (this.#currentScale === "C" || this.#currentInfo === undefined) return;
      this.#changeCurrentInfoToCelsius();
      this.#changeScaleToCelsius();
      this.#displayWeather();
    });

    this.#fahrenheitBtn.addEventListener("click", () => {
      if (this.#currentScale === "F" || this.#currentInfo === undefined) return;
      this.#changeCurrentInfoToFahrenheit();
      this.#changeScaleToFahrenheit();
      this.#displayWeather();
    });
  }
}
