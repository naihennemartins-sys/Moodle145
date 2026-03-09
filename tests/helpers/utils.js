const MESES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

async function preencherCurso(page, curso, prefixo) {
  await page.locator('#id_fullname').fill(`${prefixo} ${curso.nomeCompletoCurso}`);
  await page.locator('#id_shortname').clear();
  await page.locator('#id_shortname').fill(`${prefixo} ${curso.nomeAbreviadoCurso}`);
  await page.locator('select[name="startdate[day]"]').selectOption(curso.diaInicio);
  await page.locator('select[name="startdate[month]"]').selectOption(MESES[curso.mesInicio - 1]);
  await page.locator('select[name="startdate[year]"]').selectOption(curso.anoInicio);
  await page.locator('select[name="enddate[day]"]').selectOption(curso.diaTermino);
  await page.locator('select[name="enddate[month]"]').selectOption(MESES[curso.mesTermino - 1]);
  await page.locator('select[name="enddate[year]"]').selectOption(curso.anoTermino);
  await page.locator('#id_idnumber').fill(`${prefixo}${curso.numeroId}`);
}

function numeroSequencial() {
  return Date.now().toString();
}

module.exports = { preencherCurso, numeroSequencial };
