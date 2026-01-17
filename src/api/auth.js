export const loginAPI = async (email, password) => {
  if (email === "areeb@gmail.com" && password === "123456") {
    return {
      token: "fake-jwt-token-123456"
    };
  } else {
    throw new Error("Invalid email or password");
  }
};
