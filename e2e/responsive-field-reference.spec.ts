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

test('search requests the index only for a query and can recover from a failed load', async ({
  page,
}) => {
  const index = '**/assets/search/field-search-*.json';
  let requests = 0;
  await page.route(index, async (route) => {
    requests += 1;
    if (requests === 1) await route.fulfill({status: 503});
    else await route.continue();
  });
  await page.goto('/connector-engineering-field-guide/search');
  const input = page.getByRole('searchbox', {
    name: 'Part number, family, or task',
  });
  await expect(input).toBeVisible();
  expect(requests).toBe(0);
  await input.fill('DT06');
  await page.getByRole('button', {name: 'Search', exact: true}).click();
  await expect(page.getByRole('status')).toHaveText(
    'Search is temporarily unavailable.',
  );
  await page.getByRole('button', {name: 'Retry search'}).click();
  await expect(page.getByRole('status')).toContainText('DT06');
  expect(requests).toBe(2);
});

test('comparison retains family and labels on phone and paper', async ({
  page,
}) => {
  await page.setViewportSize({width: 360, height: 850});
  const response = await page.goto(
    '/connector-engineering-field-guide/tools/connector-comparison-matrix',
  );
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole('heading', {level: 1})).toContainText(
    'Connector Comparison Matrix',
  );
  const table = page.getByRole('table', {name: 'Connector family comparison'});
  await expect(table).toBeVisible();
  const microD = table.locator('tbody tr').filter({hasText: 'Micro-D'});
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
