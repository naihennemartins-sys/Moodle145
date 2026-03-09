const { test, expect } = require('@playwright/test');
const { preencherCurso, numeroSequencial } = require('./helpers/utils');
const cursos = require('./fixtures/massaAddCurso.json');

test.describe('Testando Sandbox Demo 4.5', () => {
  let prefixo;

  test.beforeEach(async ({ page }) => {
    prefixo = numeroSequencial();
    await page.goto('/login');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('sandbox24');
    await page.locator('#loginbtn').click();
    await page.goto('/course/edit.php');
  });

  test.describe('Adição de Curso', () => {
    test('deve adicionar um curso com sucesso com dados sequenciais', async ({ page }) => {
      for (const curso of cursos) {
        await preencherCurso(page, curso, prefixo);
        await page.locator('#id_saveanddisplay').click();
        await expect(page).toHaveURL(/\/course\/view\.php/);
        await page.goto('/course/edit.php');
        prefixo = numeroSequencial();
      }
    });

    test('deve exibir mensagens de validação para campos obrigatórios', async ({ page }) => {
      await page.locator('#id_saveanddisplay').click();
      await expect(page.locator('#id_error_fullname')).toContainText('Missing full name');
      await expect(page.locator('#id_error_shortname')).toContainText('Missing short name');
    });

    test('deve exibir mensagem de erro ao inserir ID do Curso já utilizado', async ({ page }) => {
      const idExistente = `id_${prefixo}`;

      // Cria o primeiro curso com o ID
      await page.locator('#id_fullname').fill(`${prefixo} Curso 1`);
      await page.locator('#id_shortname').fill(`${prefixo} C1`);
      await page.locator('#id_idnumber').fill(idExistente);
      await page.locator('#id_saveanddisplay').click();
      await expect(page).toHaveURL(/\/course\/view\.php/);

      // Tenta criar um segundo curso com o mesmo ID
      await page.goto('/course/edit.php');
      await page.locator('#id_fullname').fill(`${prefixo} Curso 2`);
      await page.locator('#id_shortname').fill(`${prefixo} C2`);
      await page.locator('#id_idnumber').fill(idExistente);
      await page.locator('#id_saveanddisplay').click();
      await expect(page.locator('#id_error_idnumber')).toContainText('ID number is already used for another course');
    });
  });
});
