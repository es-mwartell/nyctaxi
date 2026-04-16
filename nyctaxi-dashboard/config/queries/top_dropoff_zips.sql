SELECT
  CAST(dropoff_zip AS STRING) AS zip_code,
  COUNT(*) AS trip_count
FROM samples.nyctaxi.trips
GROUP BY dropoff_zip
ORDER BY trip_count DESC
LIMIT 10
