import api from "./client";
import type { Page } from "./reviews";
import type { UserSummary } from "./user";

export type FollowList = "followers" | "following";

export const getFollowList = async (
  userId: number,
  list: FollowList,
  options: { page: number; pageSize: number },
): Promise<Page<UserSummary>> => {
  const { data } = await api.get<Page<UserSummary>>(
    `/follow/${userId}/${list}`,
    { params: options },
  );
  return data;
};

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
