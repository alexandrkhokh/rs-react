import { type forecast} from "../types";

type Prop = {
    forecast: forecast;
}

export default function WeatherSection({forecast}: Prop){
    return (
        <section>
            <div>
                apparent_temperature: {forecast?.current?.apparent_temperature}{' '}
                {forecast?.current_units?.apparent_temperature}
            </div>
            <div>
                temperature_2m: {forecast?.current?.temperature_2m}{' '}
                {forecast?.current_units?.temperature_2m}
            </div>
            <div>
                wind_speed_10m: {forecast?.current?.wind_speed_10m}{' '}
                {forecast?.current_units?.wind_speed_10m}
            </div>
        </section>
    )
}