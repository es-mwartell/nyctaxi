SELECT
  CAST(pickup_zip AS STRING) AS zip_code,
  COUNT(*) AS trip_count
FROM samples.nyctaxi.trips
GROUP BY pickup_zip
ORDER BY trip_count DESC
LIMIT 10
