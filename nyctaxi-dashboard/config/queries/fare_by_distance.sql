SELECT
  CASE
    WHEN trip_distance < 1 THEN '< 1 mi'
    WHEN trip_distance < 2 THEN '1-2 mi'
    WHEN trip_distance < 5 THEN '2-5 mi'
    WHEN trip_distance < 10 THEN '5-10 mi'
    ELSE '10+ mi'
  END AS distance_bucket,
  CASE
    WHEN trip_distance < 1 THEN 1
    WHEN trip_distance < 2 THEN 2
    WHEN trip_distance < 5 THEN 3
    WHEN trip_distance < 10 THEN 4
    ELSE 5
  END AS bucket_order,
  COUNT(*) AS trip_count,
  ROUND(AVG(fare_amount), 2) AS avg_fare
FROM samples.nyctaxi.trips
GROUP BY distance_bucket, bucket_order
ORDER BY bucket_order
