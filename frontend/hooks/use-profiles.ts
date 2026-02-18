import { profileHandler } from "@/lib/profile-handler";
import { useProfilesStore } from "@/store/profiles";
import { useEffect, useState } from "react";

export function useProfiles(page?: number,
		  search?: string,
		  limit?: number,) {
	const [loading, setLoading] = useState(true);
	const setProfiles = useProfilesStore((state: any) => state.setProfiles);

	useEffect(() => {
		const fetchProfiles = async () => {
		  try {
			const response = await profileHandler().handleAll(page, search, limit);
			setProfiles(response.data);
		  } catch (error) {
			console.log('Error retrieving profiles');
		  } finally {
			setLoading(false);
		  }
		};

		fetchProfiles();
	});
	return { loading };
}
