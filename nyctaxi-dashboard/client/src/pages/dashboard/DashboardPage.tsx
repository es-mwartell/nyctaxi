import {
    useAnalyticsQuery,
    BarChart,
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    Skeleton,
} from '@databricks/appkit-ui/react';

function StatCard({ label, value, loading }: { label: string; value: string; loading: boolean }) {
    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <Skeleton className="h-8 w-24" />
                ) : (
                    <div className="text-3xl font-bold text-foreground">{value}</div>
                )}
            </CardContent>
        </Card>
    );
}

export function DashboardPage() {
    const { data: stats, loading: statsLoading } = useAnalyticsQuery('summary_stats', {});

    const row = stats?.[0];
    const totalTrips = row ? Number(row.total_trips).toLocaleString() : '—';
    const avgFare = row ? `$${Number(row.avg_fare).toFixed(2)}` : '—';
    const avgDistance = row ? `${Number(row.avg_distance).toFixed(2)} mi` : '—';
    const avgDuration = row ? `${Number(row.avg_duration_minutes).toFixed(1)} min` : '—';

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Total Trips" value={totalTrips} loading={statsLoading} />
                <StatCard label="Avg Fare" value={avgFare} loading={statsLoading} />
                <StatCard label="Avg Distance" value={avgDistance} loading={statsLoading} />
                <StatCard label="Avg Duration" value={avgDuration} loading={statsLoading} />
            </div>

            {/* Trips by Hour + Trips by Day */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Trips by Hour of Day</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            queryKey="trips_by_hour"
                            parameters={{}}
                            xKey="hour_of_day"
                            yKey="trip_count"
                            height={280}
                        />
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Trips by Day of Week</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            queryKey="trips_by_day"
                            parameters={{}}
                            xKey="day_name"
                            yKey="trip_count"
                            height={280}
                        />
                    </CardContent>
                </Card>
            </div>

            {/* Fare by Distance Bucket */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Average Fare by Trip Distance</CardTitle>
                </CardHeader>
                <CardContent>
                    <BarChart
                        queryKey="fare_by_distance"
                        parameters={{}}
                        xKey="distance_bucket"
                        yKey="avg_fare"
                        height={280}
                    />
                </CardContent>
            </Card>

            {/* Top Pickup + Dropoff Zips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Top 10 Pickup Zip Codes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            queryKey="top_pickup_zips"
                            parameters={{}}
                            xKey="zip_code"
                            yKey="trip_count"
                            orientation="horizontal"
                            height={320}
                        />
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Top 10 Dropoff Zip Codes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <BarChart
                            queryKey="top_dropoff_zips"
                            parameters={{}}
                            xKey="zip_code"
                            yKey="trip_count"
                            orientation="horizontal"
                            height={320}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
