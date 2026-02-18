// hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { authHandler } from '@/lib/auth-handler';
import { profileHandler } from '@/lib/profile-handler';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/user';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const setProfile = useUserStore((state: any) => state.setProfile);
  const setUserId = useUserStore((state: any) => state.setUserId);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const responseMe = await authHandler().handleMe();
        setUser(responseMe);
		const responseProfile = await profileHandler().handleMe();
		setUserId(responseMe.id);
		setProfile(responseProfile);
      } catch (error) {
        console.error("Auth check failed");
        router.push('/auth');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  return { user, loading, isAuthenticated: !!user };
}

export function useAuthRefresh() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        await authHandler().handleRefresh();
		router.push('/chat');
      } catch (error) {
        console.error("Auth check failed");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  return { loading };
}