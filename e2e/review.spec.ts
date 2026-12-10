import { expect, test } from "@playwright/test";

test("un usuario se registra, busca una canción y la reseña", async ({
  page,
}) => {
  const nickname = `e2e-${crypto.randomUUID().slice(0, 8)}`;
  const opinion = `La mejor canción del disco, según ${nickname}.`;

  await test.step("registrarse", async () => {
    await page.goto("/");
    await page.getByRole("button", { name: "Registrarse" }).click();

    const modal = page.getByRole("dialog");
    await modal.getByLabel("Nickname").fill(nickname);
    await modal.getByLabel("Email").fill(`${nickname}@example.com`);
    await modal
      .getByLabel("Contraseña", { exact: true })
      .fill("contraseña-de-prueba");
    await modal.getByLabel("Confirmar contraseña").fill("contraseña-de-prueba");
    await modal.getByRole("button", { name: "Crear cuenta" }).click();

    await expect(modal).toBeHidden();
  });

  await test.step("buscar una canción y entrar a su ficha", async () => {
    await page.getByPlaceholder("Buscar...").fill("Daft Punk One More Time");
    await page.getByRole("link", { name: "One More Time" }).first().click();

    await expect(page).toHaveURL(/\/track\/\d+$/);
  });

  await test.step("publicar la reseña", async () => {
    await page
      .getByRole("button", { name: "4.5 estrellas", exact: true })
      .click();
    await page.getByLabel("Tu opinión").fill(opinion);
    await page.getByRole("button", { name: "Publicar reseña" }).click();

    await expect(page.getByText("¡Reseña publicada!")).toBeVisible();
  });

  await test.step("ver la reseña en la ficha después de recargar", async () => {
    await page.reload();

    const review = page.getByRole("article").filter({ hasText: opinion });
    await expect(review.getByRole("link", { name: nickname })).toBeVisible();
    await expect(review.getByLabel("4.5 de 5 estrellas")).toBeVisible();
  });
});
