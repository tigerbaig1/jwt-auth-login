// 1. DYNAMIC REGISTER API
export const registerAPI = async (userData) => {
  // LocalStorage se pehle se majood users uthao ya khali array lo
  const existingUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");

  // Check karo email pehle se register to nahi hai
  const userExists = existingUsers.some(u => u.email === userData.email);
  if (userExists) {
    throw new Error("Email already registered!");
  }

  // Naya user push karo aur unique ID de do
  const newUser = {
    id: existingUsers.length + 1,
    ...userData,
    role: "Customer", // Default role
    joined: new Date().toISOString().split('T')[0], // Aaj ki date
    status: "Active",
    language: "English",
    recentActivity: ["Signed up successfully"]
  };

  existingUsers.push(newUser);
  localStorage.setItem("registered_users", JSON.stringify(existingUsers));

  return { message: "Registration Successful!", user: newUser };
};

// 2. DYNAMIC LOGIN API
export const loginAPI = async (email, password) => {
  // LocalStorage wale users uthao
  const existingUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");

  // User ko array mein dhoondho
  const user = existingUsers.find(u => u.email === email && u.password === password);

  if (user) {
    // Agar mil jaye to token ke sath user ki details bhi bhej do
    return {
      token: `fake-jwt-token-${user.id}-${Date.now()}`,
      user: user
    };
  } else {
    throw new Error("Invalid email or password");
  }
};