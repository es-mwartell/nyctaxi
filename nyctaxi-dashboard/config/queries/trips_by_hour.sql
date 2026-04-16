SELECT
  hour(tpep_pickup_datetime) AS hour_of_day,
  COUNT(*) AS trip_count
FROM samples.nyctaxi.trips
GROUP BY hour(tpep_pickup_datetime)
ORDER BY hour_of_day
