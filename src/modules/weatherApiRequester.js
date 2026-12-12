
export class WeatherApiRequester {
  static async requestApiPromise(city) {
    try {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=QP467N2UMJL8FEAAPML2ANP9Y`;

      const response = await fetch(url);

      if (!response.ok) throw new Error();

      const data = await response.json();

      console.log(data);
      console.log(this.#formatApiData(data));
    } catch (err) {
      console.log("erro!");
      console.log(err);
    }
  }

  static #formatApiData(data) {
    return {
      resolvedAddress: data.resolvedAddress,
      description: data.description,
      currentConditions: {
        condition: data.currentConditions.condition,
        icon: data.currentConditions.icon,
        feelslike: data.currentConditions.feelslike,
        humidity: data.currentConditions.humidity,
        windspeed: data.currentConditions.windspeed,
        dew: data.currentConditions.dew,
        temp: data.currentConditions.temp,
      },
      days: data.days.map((day) => {
        return {
          datetime: day.datetime,
          tempmax: day.tempmax,
          tempmin: day.tempmin,
        };
      }),
    };
  }
}
