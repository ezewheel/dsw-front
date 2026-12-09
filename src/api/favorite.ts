import api from "./client";
import type { MusicalEntityType } from "./musical-entity";
import type { Page, ReviewedEntity } from "./reviews";

export const getUserFavorites = async (
  userId: number,
  type: MusicalEntityType,
  options: { page: number; pageSize: number },
): Promise<Page<ReviewedEntity>> => {
  const { data } = await api.get<Page<ReviewedEntity>>(
    `/favorite/user/${userId}`,
    { params: { type, ...options } },
  );
  return data;
};

export const isFavorite = async (
  type: MusicalEntityType,
  externalId: string,
): Promise<boolean> => {
  const { data } = await api.get<{ isFavorite: boolean }>(
    `/favorite/${type}/${externalId}`,
  );
  return data.isFavorite;
};

export const addFavorite = async (
  type: MusicalEntityType,
  externalId: string,
): Promise<void> => {
  await api.post(`/favorite/${type}/${externalId}`);
};

export const removeFavorite = async (
  type: MusicalEntityType,
  externalId: string,
): Promise<void> => {
  await api.delete(`/favorite/${type}/${externalId}`);
};
