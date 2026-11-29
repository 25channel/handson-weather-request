const TOKYO_COORDINATES = {
    latitude: 35.6895,
    longitude: 139.6917
};

interface WeatherResponse {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    current: {
        time: string;
        weather_code: number;
        temperature_2m: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
    };
}

const describeWeatherCode = (code: number): string => {
    if (code === 0) return "快晴";
    if (code === 1) return "晴れ";
    if (code === 2) return "一部曇り";
    if (code === 3) return "曇り";
    if (code === 45 || code === 48) return "霧";
    if (code >= 51 && code <= 55) return "霧雨";
    if (code >= 61 && code <= 65) return "雨";
    if (code >= 71 && code <= 77) return "雪";
    if (code >= 80 && code <= 82) return "にわか雨";
    if (code === 95 || code === 96 || code === 99) return "雷雨";
    return "不明";
};

const main = async (): Promise<void> => {
    const url = new URL(`https://api.open-meteo.com/v1/forecast`);
    url.search = new URLSearchParams({
        latitude: TOKYO_COORDINATES.latitude.toString(),
        longitude: TOKYO_COORDINATES.longitude.toString(),
        current: "weather_code,temperature_2m,relative_humidity_2m,wind_speed_10m",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "Asia/Tokyo"
    }).toString();

    const response = await fetch(url.toString());
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const weather: WeatherResponse = await response.json();
    console.log(`東京の現在: ${weather.current.time}`);
    console.log(`天気: ${describeWeatherCode(weather.current.weather_code)}`);
    console.log(`気温: ${weather.current.temperature_2m}°C`);
    console.log(`湿度: ${weather.current.relative_humidity_2m}%`);
    console.log(`風速: ${weather.current.wind_speed_10m} km/h`);
};

main().catch(error => {
    if (error instanceof Error) {
        console.error("エラーが発生しました:", error.message);
    }
});
