import api from "./api";

const JOB_ENDPOINTS = Object.freeze({
  list: "/jobs/",
  categories: "/jobs/categories/",
});

const getJobResults = (data) => {
  const jobs = Array.isArray(data) ? data : data?.results;

  if (!Array.isArray(jobs)) {
    throw new TypeError("Jobs API response must contain a results array.");
  }

  return jobs;
};

const getCategoryResults = (data) => {
  const categoryData = data?.categories;

  if (Array.isArray(categoryData)) {
    return categoryData
      .map(({ jobcategory, count }) => [jobcategory, count])
      .filter(([title]) => typeof title === "string" && title.trim());
  }

  if (categoryData && typeof categoryData === "object") {
    return Object.entries(categoryData).map(([title, value]) =>
      value && typeof value === "object"
        ? [value.jobcategory ?? title, value.count]
        : [title, value]
    );
  }

  throw new TypeError("Categories API response must contain category data.");
};

const jobService = {
  getJobs: async () => {
    const response = await api.get(JOB_ENDPOINTS.list);
    return getJobResults(response.data);
  },
  getCategories: async () => getCategoryResults((await api.get(JOB_ENDPOINTS.categories)).data),
  getJobDetail: (id) =>
    api.get(`${JOB_ENDPOINTS.list}${encodeURIComponent(id)}/`),
};

export default jobService;
