import { useSelector } from "react-redux";
import {
  selectConstructorStanding,
  selectDriverStanding,
  selectFirtsRace,
  selectLoadContent,
  useGetDriverSeasonStatsQuery,
} from "../../redux";
import { ContentSection } from "./ContentSection";
import { ContentSectionLoading } from "./ContentSectionLoading";

const IMAGES_API = "https://race-results-api.onrender.com/api";

const Stat = ({ label, value }: { label: string; value?: string | number }) => (
  <div className="text-lg">
    {label}: <span className="font-semibold">{value ?? "-"}</span>
  </div>
);

/** Shown on the home page once the season is over, in place of the next race. */
export const ContentSectionSeasonChampions = () => {
  const driverStanding = useSelector(selectDriverStanding);
  const constructorStanding = useSelector(selectConstructorStanding);
  const firstRace = useSelector(selectFirtsRace);
  const { loadDriverStanding, loadConstructorStanding } =
    useSelector(selectLoadContent);

  const driverChampion = driverStanding[0];
  const constructorChampion = constructorStanding[0];
  const { data: stats } = useGetDriverSeasonStatsQuery(
    { season: "current", driverId: driverChampion?.Driver.driverId ?? "" },
    { skip: !driverChampion }
  );

  if (!loadDriverStanding || !loadConstructorStanding || !driverChampion || !constructorChampion) {
    return <ContentSectionLoading />;
  }

  const season = firstRace?.season ?? "";
  const { Driver: driver } = driverChampion;
  const { Constructor: constructor } = constructorChampion;

  return (
    <div className="grid grid-cols-2 gap-0 lg:gap-5">
      <div className="col-span-2 lg:col-span-1">
        <ContentSection title={`${season} Drivers' Champion`} fullTile>
          <div className="col-span-2 mt-3 text-xl font-semibold">
            Congratulations {driver.givenName} {driver.familyName}
          </div>
          <div className="col-span-1">
            <img
              className="mt-4 h-28 w-28 sm:h-32 sm:w-32 m-auto rounded-full object-cover"
              src={`${IMAGES_API}/drivers/${driver.driverId}/image`}
              alt={`${driver.givenName} ${driver.familyName}`}
            />
          </div>
          <div className="col-span-1 flex flex-col justify-center">
            <Stat label="Points" value={driverChampion.points} />
            <Stat label="Wins" value={driverChampion.wins} />
            <Stat label="Poles" value={stats?.poles} />
            <Stat label="Fastest Laps" value={stats?.fastestLaps} />
          </div>
        </ContentSection>
      </div>
      <div className="col-span-2 lg:col-span-1">
        <ContentSection title={`${season} Constructors' Champion`} fullTile>
          <div className="col-span-2 mt-3 text-xl font-semibold">
            Congratulations {constructor.name}
          </div>
          <div className="col-span-1 flex items-center justify-center">
            <img
              className="max-h-24 max-w-full mt-4 hidden dark:block"
              src={`${IMAGES_API}/teams/${constructor.constructorId}/image/miniImage/dark`}
              alt={constructor.name}
            />
            <img
              className="max-h-24 max-w-full mt-4 block dark:hidden"
              src={`${IMAGES_API}/teams/${constructor.constructorId}/image/miniImage`}
              alt={constructor.name}
            />
          </div>
          <div className="col-span-1 flex flex-col justify-center">
            <Stat label="Points" value={constructorChampion.points} />
            <Stat label="Wins" value={constructorChampion.wins} />
          </div>
        </ContentSection>
      </div>
    </div>
  );
};
