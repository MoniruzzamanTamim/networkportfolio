const API_BASE_URL = (
  process.env.REACT_APP_BACKEND_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export const requestBackend = async (path, options = {}) => {
  const headers = { ...options.headers };
  let body = options.body;
  const { user, forceRefreshToken = false, ...fetchOptions } = options;

  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  if (user) {
    headers.Authorization = `Bearer ${await user.getIdToken(forceRefreshToken)}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...fetchOptions,
      body,
      headers,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Unable to reach the backend at ${API_BASE_URL}. Start the backend server and check your connection.`
      );
    }
    throw error;
  }
  const responseText = await response.text();
  let responseData;

  try {
    responseData = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(responseData.error || `Request failed (${response.status}).`);
  }

  return responseData;
};
