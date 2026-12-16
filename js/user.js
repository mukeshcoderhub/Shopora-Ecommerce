export const getUserDetails = () => {
  const user = localStorage.getItem("user");
  if (user) {
    return JSON.parse(user);
  } else return;
};
