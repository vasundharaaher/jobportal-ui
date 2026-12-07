import { useCallback, useEffect, useState } from "react";
import candidateService from "../services/candidateService";

function getErrorMessage(error, fallback) {
  return (
    error.response?.data?.message ||
    error.response?.data?.detail ||
    error.message ||
    fallback
  );
}

function useCandidateSavedJobs(enabled) {
  const [savedJobs, setSavedJobs] = useState({});
  const [savingJobIds, setSavingJobIds] = useState({});
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    if (!enabled) {
      return undefined;
    }

    const fetchSavedJobs = async () => {
      setLoading(true);
      try {
        const savedJobList = await candidateService.getSavedJobs();
        if (isMounted) {
          setSavedJobs(
            Object.fromEntries(
              savedJobList.map((savedJob) => [
                String(savedJob.job_id),
                savedJob.id,
              ])
            )
          );
          setError("");
        }
      } catch (requestError) {
        if (isMounted) {
          setError(getErrorMessage(requestError, "Unable to load saved jobs."));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSavedJobs();

    return () => {
      isMounted = false;
    };
  }, [enabled]);

  const toggleSavedJob = useCallback(
    async (jobId) => {
      if (!enabled) {
        return;
      }

      const jobKey = String(jobId);
      if (savingJobIds[jobKey]) {
        return;
      }

      setError("");
      setSavingJobIds((current) => ({ ...current, [jobKey]: true }));

      try {
        const savedJobId = savedJobs[jobKey];
        if (savedJobId) {
          await candidateService.removeSavedJob(savedJobId);
          setSavedJobs((current) => {
            const updated = { ...current };
            delete updated[jobKey];
            return updated;
          });
        } else {
          const result = await candidateService.addSavedJob(jobId);
          if (!result.saved_job?.id) {
            throw new Error("Saved job response did not include its record ID.");
          }
          setSavedJobs((current) => ({
            ...current,
            [jobKey]: result.saved_job.id,
          }));
        }
      } catch (requestError) {
        setError(
          getErrorMessage(requestError, "Unable to update saved job.")
        );
      } finally {
        setSavingJobIds((current) => {
          const updated = { ...current };
          delete updated[jobKey];
          return updated;
        });
      }
    },
    [enabled, savedJobs, savingJobIds]
  );

  return {
    savedJobs: enabled ? savedJobs : {},
    savingJobIds: enabled ? savingJobIds : {},
    loading: enabled && loading,
    error: enabled ? error : "",
    toggleSavedJob,
  };
}

export default useCandidateSavedJobs;
