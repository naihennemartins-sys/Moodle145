const { test, expect, chromium } = require('@playwright/test');
const { loginAndSaveSession, createAuthContext } = require('./helpers/auth');
const { preencherCurso, numeroSequencial } = require('./helpers/utils');
const cursos = require('./fixtures/massaAddCurso.json');

const BASE_URL = 'https://sandbox.moodledemo.net';

test.describe('Testando Sandbox Demo 4.5', () => {
  let browser, context, page, prefixo;

  test.beforeAll(async () => {
    browser = await chromium.launch();
    await loginAndSaveSession(browser, 'admin', 'Admin1234!', BASE_URL);
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test.beforeEach(async () => {
    context = await createAuthContext(browser, BASE_URL);
    page = await context.newPage();
    prefixo = numeroSequencial();
    await page.goto('/course/edit.php');
  });

  test.afterEach(async () => {
    await context.close();
  });

  test.describe('Adição de Curso', () => {
    test('deve adicionar um curso com sucesso com dados sequenciais', async () => {
      for (const curso of cursos) {
        await preencherCurso(page, curso, prefixo);
        await page.locator('[data-action="save"]').click();
        await expect(page.getByText('Course added')).toBeVisible();
        await page.goto('/course/edit.php');
        prefixo = numeroSequencial();
      }
    });

    test('deve exibir mensagens de validação para campos obrigatórios', async () => {
      await page.locator('[data-action="save"]').click();
      await expect(page.getByText('Full name')).toBeVisible();
      await expect(page.getByText('Short name')).toBeVisible();
    });

    test('deve exibir mensagem de erro ao inserir letras no campo ID do Curso', async () => {
      await page.locator('#id_idnumber').fill('ABC');
      await page.locator('[data-action="save"]').click();
      await expect(page.getByText('This field can only contain numbers.')).toBeVisible();
    });
  });
});
