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
      query: (season: string) => `${season}.json`,
    }),
    getRace: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}.json`,
    }),
    getDriverStandings: builder.query({
      query: (season: string) => `${season}/driverStandings.json`,
    }),
    getConstructorStandings: builder.query({
      query: (season: string) => `${season}/constructorStandings.json`,
    }),
    getResults: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}/results.json`,
    }),
    getResultsQualifying: builder.query({
      query: ({ season, race }: GetRaceProps) => `${season}/${race}/qualifying.json`,
    }),
    getDrivers: builder.query({
      query: ({ season, constructor }: GetDriverProps) => `${season}${constructor !== '0' ? `/constructors/${constructor}` : ''}/drivers.json`,
    }),
    getConstructors: builder.query({
      query: (season: string) => `${season}/constructors.json`,
    }),
    getDriverSeasons: builder.query({
      query: (driverId: string) => `drivers/${driverId}/seasons.json?limit=100`,
    }),
    getDriverResults: builder.query({
      query: ({ season, driverId }: GetDriverResultsProps) => `${season}/drivers/${driverId}/results.json?limit=100`,
    }),
    // Jolpica requires a season for standings queries, so check each season the driver raced
    getDriverChampionships: builder.query({
      async queryFn(driverId: string, _api, _extra, baseQuery) {
        const seasonsRes = await baseQuery(`drivers/${driverId}/seasons.json?limit=100`);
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
} = f1Api;
