SELECT
  date_format(tpep_pickup_datetime, 'EEEE') AS day_name,
  dayofweek(tpep_pickup_datetime) AS day_num,
  COUNT(*) AS trip_count
FROM samples.nyctaxi.trips
GROUP BY day_name, day_num
ORDER BY day_num
