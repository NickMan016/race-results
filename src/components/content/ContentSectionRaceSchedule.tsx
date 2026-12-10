import { Race } from "../../types";
import { ContentSection } from "./ContentSection";
import moment from "moment";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus } from "@fortawesome/free-solid-svg-icons";
import { getFlagUrl } from "../../utils/flags";

interface ContentSectionRaceScheduleProps {
  race: Race;
}

export const ContentSectionRaceSchedule = ({
  race,
}: ContentSectionRaceScheduleProps) => {
  const flagUrl = getFlagUrl(race.Circuit.Location.country);
  const datePractice = moment(
    `${race.FirstPractice?.date}T${
      race.FirstPractice?.time !== undefined
        ? race.FirstPractice?.time
        : "23:59:00Z"
    }`
  );
  const dateRace = moment(
    `${race.date}T${race.time !== undefined ? race.time : "23:59:00Z"}`
  );


  return (
    <div className="col-span-6 xl:col-span-2">
      <ContentSection
        title={`${
          race.raceName.length <= 20
            ? race.raceName
            : `${race.raceName.slice(0, 20)}...`
        }`}
        schedule
      >
        <div className="col-span-1 flex justify-end">
          {flagUrl !== "" && (
            <img
              className="inline-block h-6 drop-shadow-flag dark:drop-shadow-flag-dark"
              src={flagUrl}
              alt="flag"
            />
          )}
        </div>
        <div className="col-span-2">
          <div className="flex items-center justify-start space-x-4">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {race.Circuit.circuitName}
              </div>
              <div className="text-lg font-medium">
                {`${race.Circuit.Location.locality}, ${race.Circuit.Location.country}`}
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 mt-2 flex justify-end items-center">
          <div className="flex flex-col items-center">
            <p className="text-xl leading-none text-gray-800 dark:text-gray-400">
              {datePractice.format("DD")}
            </p>
            <p className="text-sm text-gray-800 uppercase dark:text-gray-400">
              {datePractice.format("MMM")}
            </p>
          </div>

          <FontAwesomeIcon
            icon={faMinus}
            className="mx-1 text-gray-800 uppercase dark:text-gray-400"
          />

          <div className="flex flex-col items-center">
            <p className="text-xl leading-none text-gray-800 dark:text-gray-400">
              {dateRace.format("DD")}
            </p>
            <p className="text-sm text-gray-800 uppercase dark:text-gray-400">
              {dateRace.format("MMM")}
            </p>
          </div>
        </div>
      </ContentSection>
    </div>
  );
};
