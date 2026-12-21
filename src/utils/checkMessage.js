// The user server answers 200 even when something failed, only the message
// tells. Returns the data, or throws an error with text to show the user.
export const checkMessage = (data, success) => {
  if (data?.message && success.test(data.message)) return data;

  // 11000: MongoDB duplicate key, only usernames are unique
  if (data?.code === 11000) throw new Error("That username is already taken.");
  throw new Error(data?.message ?? "Something went wrong. Please try again.");
};
