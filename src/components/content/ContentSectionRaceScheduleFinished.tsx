import { useDispatch } from "react-redux";
import { Race } from "../../types";
import { ContentSection } from "./ContentSection";
import { changeRaceSelected } from "../../redux";
import { getFlagUrl } from "../../utils/flags";

interface ContentSectionRaceScheduleProps {
  race: Race;
}

export const ContentSectionRaceScheduleFinished = ({
  race,
}: ContentSectionRaceScheduleProps) => {
  const dispatch = useDispatch();
  const flagUrl = getFlagUrl(race.Circuit.Location.country);


  return (
    <div className="col-span-6 xl:col-span-3">
      <ContentSection title={race.raceName} schedule>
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
                {race.Circuit.circuitName}
              </div>
              <div className="text-lg font-medium">
                {`${race.Circuit.Location.locality}, ${race.Circuit.Location.country}`}
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-3 mt-1 flex items-end sm:col-span-1 sm:mt-0">
          <button
            onClick={() => {
              dispatch(changeRaceSelected(race));
            }}
            className="bg-[#EE0000] text-gray-200 block w-full py-1 rounded"
          >
            About Race
          </button>
        </div>
      </ContentSection>
    </div>
  );
};
