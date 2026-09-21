const getErrorMessage = (error, fallback) => {
  const data = error.response?.data;

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.join(", ");
  }

  return data?.message || fallback;
};

export default getErrorMessage;
