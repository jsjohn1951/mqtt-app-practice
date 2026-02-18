import { api } from "./api-client";

function rtnFormData(formData: FormData) {
  return {
    username: formData.get("username"),
    image: formData.get("image"),
    description: formData.get("description"),
  };
}

export const profileHandler = () => {
  const handleCreate = async (formData: FormData) => {
    const { username, image, description } = rtnFormData(formData);
    try {
      const response = await api.post("/profile/create", {
        username,
        image,
        description,
      });
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  const handleMe = async () => {
    try {
      const response = await api.get("/profile/me");
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  const handleAll = async (
    page: number = 1,
    search: string = "",
    limit: number = 10,
  ) => {
    try {
      const response = await api.get("/profile/all", {
        params: {
          search: search,
          page: page,
          limit: limit,
        },
      });
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  const handleUpdate = async (formData: FormData) => {
    const { username, image, description } = rtnFormData(formData);
    try {
      const response = await api.post("/profile/update", {
        username,
        image,
        description,
      });
	  return response.data;
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  return {
    handleCreate: handleCreate,
    handleMe: handleMe,
    handleAll: handleAll,
    handleUpdate: handleUpdate,
  };
};
