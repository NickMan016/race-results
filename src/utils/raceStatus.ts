// Jolpica reports lapped drivers as "Lapped"; older Ergast data used "+N Lap(s)".
const LAPPED_STATUS = /^\+\d+ Laps?$/;

export const isFinished = (status = "") =>
  status === "Finished" || status === "Lapped" || LAPPED_STATUS.test(status);

interface ResultLike {
  laps: string;
  status: string;
  Time?: { time: string };
}

// For lapped drivers Jolpica sends a gap in Time that ignores the lost laps,
// so show the laps down against the winner instead.
export const getResultTime = (result: ResultLike, winnerLaps?: string) => {
  if (result.status === "Lapped" && winnerLaps) {
    const lapsDown = Number(winnerLaps) - Number(result.laps);
    if (lapsDown > 0) return `+${lapsDown} Lap${lapsDown > 1 ? "s" : ""}`;
  }
  if (result.Time?.time) return result.Time.time;
  return isFinished(result.status) ? result.status : "No Time";
};
