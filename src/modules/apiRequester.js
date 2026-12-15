export class ApiRequester {
  static async requestApiPromise(localization) {
    try {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${localization}?key=QP467N2UMJL8FEAAPML2ANP9Y`;

      const response = await fetch(url);

      if (!response.ok) throw new Error();

      const data = await response.json();

      console.log(data);

      return this.#formatApiData(data);
    } catch (err) {
      console.log(err);

      return "erro";
    }
  }

  static #formatApiData(data) {
    return {
      resolvedAddress:
        data.resolvedAddress.charAt(0).toUpperCase() +
        data.resolvedAddress.slice(1),
      description: data.description,
      currentConditions: {
        condition: data.currentConditions.conditions,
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
