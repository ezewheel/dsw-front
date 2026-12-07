import api from "./client";
import type { MusicalEntityType } from "./musical-entity";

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
