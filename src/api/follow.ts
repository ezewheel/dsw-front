import api from "./client";

export const isFollowing = async (userId: number): Promise<boolean> => {
  const { data } = await api.get<{ isFollowing: boolean }>(
    `/follow/${userId}`,
  );
  return data.isFollowing;
};

export const followUser = async (userId: number): Promise<void> => {
  await api.post(`/follow/${userId}`);
};

export const unfollowUser = async (userId: number): Promise<void> => {
  await api.delete(`/follow/${userId}`);
};
