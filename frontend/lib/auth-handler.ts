import { api } from "./api-client";

function rtnFormData(formData: FormData) {
  return { email: formData.get("email"), password: formData.get("password") };
}

export const authHandler = () => {
  const handleLogin = async (formData: FormData) => {
    const { email, password } = rtnFormData(formData);
    try {
      const response = await api.post("/auth/login", { email, password });
	  window.location.href = '/chat';
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await api.post("/auth/logout");
	  window.location.href = '/auth';
	  return response.data;
    } catch (error) {
      console.error("Logout Failed:", error);
    }
  };

  const handleRegister = async (formData: FormData) => {
    const { email, password } = rtnFormData(formData);
    try {
      const response = await api.post("/auth/register", { email, password });
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  const handleMe = async () => {
    try {
      const response = await api.get("/auth/me");
	  return response.data;
    } catch (error) {
      console.error("Failed to retrieve user:", error);
	  throw new Error('Error: Auth Check');
    }
  };

  const handleRefresh = async () => {
    try {
      const response = await api.post("/auth/refresh");
	  return response.data;
    } catch (error) {
      console.error("Refresh Failed:", error);
    }
  };

  return {
    handleLogin: handleLogin,
	handleLogout: handleLogout,
    handleRegister: handleRegister,
    handleMe: handleMe,
	handleRefresh: handleRefresh
  };
};
