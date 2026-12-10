import { useSelector } from "react-redux";
import {
  ContentSection,
  ContentSectionLoading,
  HeadTable,
  RaceResultsTable,
  TableData,
} from "../components";
import {
  selectLoadContent,
  selectQualifyingRace,
  selectRaceSelected,
  selectResultsRace,
  useLazyGetResultsQualifyingQuery,
  useLazyGetResultsQuery,
  useGetSprintResultsQuery,
} from "../redux";
import { Result } from "../types";
import { useEffect } from "react";
import { getFlagUrl } from "../utils/flags";

const headTableQualifying: HeadTable[] = [
  { text: "Pos.", center: true },
  { text: "Driver", center: false },
  { text: "Team", center: false },
  { text: "Q1", center: true },
  { text: "Q2", center: true },
  { text: "Q3", center: true },
];

export const AboutRacePage = () => {
  const race = useSelector(selectRaceSelected);
  const raceResults = useSelector(selectResultsRace);
  const raceQualifying = useSelector(selectQualifyingRace);
  const { loadResults, loadQualifying } = useSelector(selectLoadContent);
  const flagUrl = getFlagUrl(race?.Circuit.Location.country);
  const [getResults] = useLazyGetResultsQuery();
  const [getQualifying] = useLazyGetResultsQualifyingQuery();
  // Only sprint weekends (2021 on) have a sprint to fetch
  const sprint = useGetSprintResultsQuery(
    { season: race?.season ?? "", race: race?.round ?? "" },
    { skip: race?.Sprint === undefined }
  );
  const sprintResults: Result[] | undefined =
    sprint.data?.MRData.RaceTable.Races[0]?.SprintResults;

  useEffect(() => {
    if (race !== undefined) {
      getResults({ season: race.season, race: race.round });
      getQualifying({ season: race.season, race: race.round });
    }
  }, [race, getResults, getQualifying]);


  return (
    <div className="grid grid-cols-6 gap-0 lg:gap-5">
      <div className="col-span-6 xl:col-span-2 my-5">
        <ContentSection
          title={`${
            race !== undefined && race.raceName.length <= 20
              ? race.raceName
              : `${race?.raceName.slice(0, 20)}...`
          }`}
          schedule
        >
          <div className="col-span-1 flex justify-end">
            <img
              className="inline-block h-6 drop-shadow-flag dark:drop-shadow-flag-dark"
              src={flagUrl}
              alt="flag"
            />
          </div>
          <div className="col-span-2">
            <div className="flex items-center justify-start space-x-4">
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {race?.Circuit.circuitName}
                </div>
                <div className="text-lg font-medium">
                  {`${race?.Circuit.Location.locality}, ${race?.Circuit.Location.country}`}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-3 mt-4 mb-2">
            {race !== undefined && (
              <img
                className="block mx-auto w-full drop-shadow-image"
                src={`https://race-results-api.onrender.com/api/circuits/${race.Circuit.circuitId}/image`}
                alt=""
              />
            )}
          </div>
        </ContentSection>
      </div>
      <div className="col-span-6 xl:col-span-4">
        {!loadResults ? (
          <ContentSectionLoading />
        ) : (
          <ContentSection title="Race Result">
            <RaceResultsTable results={raceResults.Results} />
          </ContentSection>
        )}

        {race?.Sprint !== undefined &&
          (sprint.isFetching ? (
            <ContentSectionLoading />
          ) : (
            sprintResults && (
              <ContentSection title="Sprint Result">
                <RaceResultsTable results={sprintResults} />
              </ContentSection>
            )
          ))}

        {!loadQualifying ? (
          <ContentSectionLoading />
        ) : (
          <ContentSection title="Qualifying">
            <div className="col-span-2 mt-2">
              <TableData headTable={headTableQualifying}>
                {raceQualifying.QualifyingResults.map((value, index) => {
                  return (
                    <tr
                      className="border-gray-700 border-b-[1px] hover:bg-gray-300 dark:border-gray-500 dark:hover:bg-gray-700"
                      key={index}
                    >
                      {headTableQualifying.map((item, indexHead) => (
                        <td
                          className={`p-2 text-sm ${
                            item.center && "text-center"
                          }`}
                          key={indexHead}
                        >
                          {indexHead === 0 && value.position}
                          {indexHead === 1 &&
                            `${value.Driver.givenName} ${value.Driver.familyName}`}
                          {indexHead === 2 && value.Constructor.name}
                          {indexHead === 3 && (value.Q1 || "No Time")}
                          {indexHead === 4 && (value.Q2 || "No Time")}
                          {indexHead === 5 && (value.Q3 || "No Time")}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </TableData>
            </div>
          </ContentSection>
        )}
      </div>
    </div>
  );
};
