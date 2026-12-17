import {expect, test} from '@playwright/test';

for (const [query, result] of [
  ['DT06', /DEUTSCH/i],
  ['W3S', /DEUTSCH/i],
  ['JST 2.54', /JST/i],
  ['B2B-XH-A', /JST XH pigtail/i],
] as const) {
  test(`field search finds ${query}`, async ({page}) => {
    await page.goto('/');
    await page.getByRole('link', {name: 'Search by part number'}).click();
    await page
      .getByRole('searchbox', {name: 'Part number, family, or task'})
      .fill(query);
    await page.getByRole('button', {name: 'Search', exact: true}).click();
    await expect(page.getByRole('status')).toContainText(query);
    await expect(
      page
        .getByRole('region', {name: 'Search results'})
        .getByRole('link', {name: result})
        .first(),
    ).toBeVisible();
  });
}

test('comparison retains family and labels on phone and paper', async ({
  page,
}) => {
  await page.setViewportSize({width: 360, height: 850});
  await page.goto('/tools/connector-comparison-matrix');
  const table = page.getByRole('table', {name: 'Connector family comparison'});
  const microD = table
    .getByRole('row')
    .filter({has: page.getByRole('rowheader', {name: /Micro-D/})});
  const note = microD.getByText('Working voltage', {exact: false});
  await expect(note).toBeVisible();
  await expect(microD.getByText('Notes', {exact: true})).toBeVisible();

  const worksheet = page.getByRole('link', {
    name: /Download the connector comparison worksheet/,
  });
  const url = await worksheet.evaluate((link: HTMLAnchorElement) => link.href);
  const file = await page.request.get(url);
  expect(file.ok()).toBeTruthy();
  expect(await file.text()).toContain('Requirement ID,Requirement and limit');

  await page.setViewportSize({width: 1440, height: 850});
  await expect(microD.getByText('Notes', {exact: true})).toBeHidden();
  await page.emulateMedia({media: 'print', colorScheme: 'light'});
  await expect(microD.getByText('Notes', {exact: true})).toBeVisible();
  await expect(note).toHaveCSS('color', 'rgb(0, 0, 0)');
});
