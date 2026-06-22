export const updateQueryParams = (searchParams, navigate, updates) => {
  const params = new URLSearchParams(searchParams);

  // LOOP through all keys (min, max, category, etc.)
  Object.keys(updates).forEach((key) => {
    const value = updates[key];

    // ✅ UPDATE / APPEND
    if (value) {
      params.set(key, value);
    }
    // ❌ DELETE
    else {
      params.delete(key);
    }
  });

  // always reset page when filters change
  params.set("page", 1);

  navigate(`/?${params.toString()}`);
};