import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { GetConstructorResultsProps, GetDriverProps, GetDriverResultsProps, GetRaceProps } from "../../types";

export const f1Api = createApi({
  reducerPath: "f1Api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.jolpi.ca/ergast/f1/" }),
  endpoints: (builder) => ({
    getCurrentSeason: builder.query({
      query: () => 'current/seasons.json',
    }),
    getRaces: builder.query({
      query: (season: string) => `${season}.json?limit=100`,
    }),
    getRace: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}.json`,
    }),
    getDriverStandings: builder.query({
      query: (season: string) => `${season}/driverStandings.json?limit=100`,
    }),
    getConstructorStandings: builder.query({
      query: (season: string) => `${season}/constructorStandings.json?limit=100`,
    }),
    getResults: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}/results.json?limit=100`,
    }),
    getSprintResults: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}/sprint.json?limit=100`,
    }),
    getResultsQualifying: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}/qualifying.json?limit=100`,
    }),
    // Jolpica's season driver list also has reserves who only drove in practice,
    // so keep the drivers in the standings. A team's list only has its racers.
    getDrivers: builder.query({
      async queryFn({ season, constructor }: GetDriverProps, _api, _extra, baseQuery) {
        const teamPath = constructor !== '0' ? `/constructors/${constructor}` : '';
        const driversRes = await baseQuery(`${season}${teamPath}/drivers.json?limit=100`);
        if (driversRes.error || teamPath) return driversRes as any;

        const standingsRes = await baseQuery(`${season}/driverStandings.json?limit=100`);
        if (standingsRes.error) return { error: standingsRes.error };
        const standings: { Driver: { driverId: string } }[] =
          (standingsRes.data as any).MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];
        // Before the first race there are no standings: show the whole list
        if (standings.length === 0) return driversRes as any;

        const racers = new Set(standings.map((s) => s.Driver.driverId));
        const data = driversRes.data as any;
        const Drivers = data.MRData.DriverTable.Drivers.filter(
          (d: { driverId: string }) => racers.has(d.driverId)
        );
        return { data: { ...data, MRData: { ...data.MRData, DriverTable: { ...data.MRData.DriverTable, Drivers } } } };
      },
    }),
    getConstructors: builder.query({
      query: (season: string) => `${season}/constructors.json?limit=100`,
    }),
    getDriverSeasons: builder.query({
      query: (driverId: string) => `drivers/${driverId}/seasons.json?limit=100`,
    }),
    getDriverResults: builder.query({
      query: ({ season, driverId }: GetDriverResultsProps) => `${season}/drivers/${driverId}/results.json?limit=100`,
    }),
    // Jolpica requires a season for standings queries, so each season is checked
    // apart. Every champion won a race that year, so only the seasons with a win
    // are checked, which keeps the requests under Jolpica's rate limit.
    getDriverChampionships: builder.query({
      async queryFn(driverId: string, _api, _extra, baseQuery) {
        const seasonsRes = await baseQuery(`drivers/${driverId}/results/1/seasons.json?limit=100`);
        if (seasonsRes.error) return { error: seasonsRes.error };
        const seasons: { season: string }[] =
          (seasonsRes.data as any).MRData.SeasonTable.Seasons;
        const StandingsLists = [];
        for (const { season } of seasons) {
          // Jolpica allows ~4 requests per second
          await new Promise((resolve) => setTimeout(resolve, 300));
          const res = await baseQuery(`${season}/drivers/${driverId}/driverStandings.json`);
          if (res.error) return { error: res.error };
          const list = (res.data as any).MRData.StandingsTable.StandingsLists[0];
          if (list?.DriverStandings[0]?.position === "1") StandingsLists.push(list);
        }
        return { data: { MRData: { StandingsTable: { StandingsLists } } } as any };
      },
    }),
    // Poles and fastest laps are not in the standings, so count them from the filtered totals
    getDriverSeasonStats: builder.query({
      async queryFn({ season, driverId }: GetDriverResultsProps, _api, _extra, baseQuery) {
        const poles = await baseQuery(`${season}/drivers/${driverId}/qualifying/1.json?limit=1`);
        if (poles.error) return { error: poles.error };
        const fastest = await baseQuery(`${season}/drivers/${driverId}/fastest/1/results.json?limit=1`);
        if (fastest.error) return { error: fastest.error };
        return {
          data: {
            poles: Number((poles.data as any).MRData.total),
            fastestLaps: Number((fastest.data as any).MRData.total),
          },
        };
      },
    }),
    getConstructorSeasons: builder.query({
      query: (constructorId: string) => `constructors/${constructorId}/seasons.json?limit=100`,
    }),
    getConstructorResults: builder.query({
      query: ({ season, constructorId }: GetConstructorResultsProps) => `${season}/constructors/${constructorId}/results.json?limit=100`,
    }),
  }),
});
// driverStandings
export const {
  useGetRacesQuery,
  useLazyGetCurrentSeasonQuery,
  useLazyGetRacesQuery,
  useLazyGetRaceQuery,
  useLazyGetConstructorStandingsQuery,
  useLazyGetDriverStandingsQuery,
  useLazyGetDriversQuery,
  useLazyGetConstructorsQuery,
  useLazyGetResultsQuery,
  useLazyGetResultsQualifyingQuery,
  useLazyGetDriverSeasonsQuery,
  useLazyGetDriverResultsQuery,
  useLazyGetDriverChampionshipsQuery,
  useLazyGetConstructorSeasonsQuery,
  useLazyGetConstructorResultsQuery,
  useGetDriverSeasonStatsQuery,
  useGetSprintResultsQuery,
} = f1Api;
