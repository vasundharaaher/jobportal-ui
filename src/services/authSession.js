export const getStoredUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && typeof user === "object" ? user : null;
  } catch {
    return null;
  }
};

export const normalizeRole = (role) => String(role || "").trim().toLowerCase();

export const getStoredAccessToken = () =>
  localStorage.getItem("access")?.trim() || null;

export const saveAuthSession = ({ access, refresh, user }) => {
  if (!access || !refresh) {
    throw new Error("A valid access and refresh token are required.");
  }

  localStorage.setItem("access", access);
  localStorage.setItem("refresh", refresh);
  localStorage.setItem("user", JSON.stringify(user));
};

export const clearAuthSession = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");
};

export const getMediaUrl = (path) => {
  if (!path || typeof path !== "string") {
    return "";
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const baseUrl = (
    import.meta.env.VITE_MEDIA_BASE_URL ||
    import.meta.env.VITE_API_BASE_URL?.replace(/\/api\/?$/, "") ||
    "http://127.0.0.1:8000"
  ).replace(/\/+$/, "");

  return `${baseUrl}/${path.replace(/^\/+/, "")}`;
};
