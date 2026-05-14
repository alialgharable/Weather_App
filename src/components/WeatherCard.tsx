import React from "react";

type Props = {
  city?: string;
  temp?: string | number;
  description?: string;
  iconUrl?: string;
  loading?: boolean;
};

export default function WeatherCard({
  city,
  temp,
  description,
  iconUrl,
  loading,
}: Props) {
  return (
    <div className="weather-card">
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          <div className="weather-main">
            <div className="city">{city}</div>
            <div className="temp">{temp}</div>
          </div>
          <div className="weather-sub">
            <div className="desc">{description}</div>
            {iconUrl ? <img src={iconUrl} alt="icon" className="icon" /> : null}
          </div>
        </>
      )}
    </div>
  );
}
