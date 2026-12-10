import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { HeadTable, TableData } from "../tables";
import { Result } from "../../types";
import { isFinished, getResultTime } from "../../utils/raceStatus";

const headTable: HeadTable[] = [
  { text: "Pos.", center: true },
  { text: "Driver", center: false },
  { text: "Team", center: false },
  { text: "Time", center: false },
  { text: "Status", center: true },
  { text: "Points", center: true },
];

// Classification of a race or a sprint, with its legend
export const RaceResultsTable = ({ results }: { results: Result[] }) => {
  return (
    <div className="col-span-2">
      <div className="mt-2 mb-1">
        <span className="mr-4">
          <FontAwesomeIcon
            icon={faCircle}
            className="mr-2 text-green-600"
          />
          Finished
        </span>
        <span className="mr-4">
          <FontAwesomeIcon
            icon={faCircle}
            className="mr-2 text-red-600"
          />
          DNF
        </span>
        <span className="mr-4">
          <FontAwesomeIcon
            icon={faCircle}
            className="mr-2 text-fuchsia-600"
          />
          Fastest Lap
        </span>
      </div>
      <TableData headTable={headTable}>
        {results.map((value, index) => {
          return (
            <tr
              className="border-gray-700 border-b-[1px] hover:bg-gray-300 dark:border-gray-500 dark:hover:bg-gray-700"
              key={index}
            >
              {headTable.map((item, indexHead) => (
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
                  {indexHead === 3 &&
                    getResultTime(value, results[0]?.laps)}
                  {indexHead === 4 && (
                    <>
                      {isFinished(value.status) ? (
                        <FontAwesomeIcon
                          icon={faCircle}
                          className="text-green-600"
                        />
                      ) : (
                        <FontAwesomeIcon
                          icon={faCircle}
                          className="text-red-600"
                        />
                      )}
                      {value.FastestLap?.rank === "1" && (
                        <FontAwesomeIcon
                          icon={faCircle}
                          className="text-fuchsia-600 ml-2"
                        />
                      )}
                    </>
                  )}
                  {indexHead === 5 && value.points}
                </td>
              ))}
            </tr>
          );
        })}
      </TableData>
    </div>
  );
};
