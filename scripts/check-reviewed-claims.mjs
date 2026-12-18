import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const claims = JSON.parse(read('maintenance/content/reviewed-claims.json'));
const line = (path, startsWith) => {
  const result = read(path)
    .split('\n')
    .find((value) => value.startsWith(startsWith));
  assert.ok(result, `${path}: reviewed claim line missing (${startsWith})`);
  return result;
};

const codingRows = (path) =>
  read(path)
    .split('\n')
    .filter((value) => /^\| [ABDXLTSKY] \|/.test(value));
const {canonical, copies} = claims.m12Codings;
const rows = codingRows(canonical);
assert.equal(
  rows.length,
  9,
  `${canonical}: expected all nine reviewed coding rows`,
);
for (const path of copies) {
  assert.deepEqual(
    codingRows(path),
    rows,
    `${path}: M12 rows differ from ${canonical}`,
  );
}

const {footnoteFiles, summary, values: withstand} = claims.microDWithstand;
const footnotes = footnoteFiles.map((path) => line(path, '[^microd]:'));
for (const [index, footnote] of footnotes.entries()) {
  const path = footnoteFiles[index];
  assert.equal(
    footnote,
    footnotes[0],
    `${path}: Micro-D source wording drifted`,
  );
  assert.match(
    footnote,
    /dielectric withstand test levels/,
    `${path}: missing DWV scope`,
  );
  for (const {value, unit, condition} of withstand) {
    assert.ok(
      footnote.includes(`${value} ${unit} (${condition})`),
      `${path}: wrong DWV value or condition`,
    );
  }
}
const summaryRow = line(summary, '| Micro-D .050 in');
for (const {value, unit, condition} of withstand) {
  assert.ok(
    summaryRow.includes(`${value} ${unit} at ${condition}`),
    `${summary}: DWV summary disagrees with evidence`,
  );
}
assert.match(summaryRow, /dielectric withstand testing/);
const matrixRow = line(
  'docs/tools/connector-comparison-matrix.md',
  '| **Micro-D',
);
assert.match(matrixRow, /Working voltage: verify exact part and application/);
assert.doesNotMatch(matrixRow, /\b(?:600|150)\s*V/);

const {occurrences, values: cycles} = claims.mil26482Durability;
for (const {file, lineStartsWith} of occurrences) {
  const passage = line(file, lineStartsWith);
  for (const {part, value} of cycles) {
    // Match the value to its own plug. An intervening number or part ends the span.
    const bridge = '[^0-9]{0,52}';
    assert.match(
      passage,
      new RegExp(
        `\\b${value}\\b${bridge}\\b${part}\\b|\\b${part}\\b${bridge}\\b${value}\\b`,
      ),
      `${file}: expected ${value} mating cycles for ${part}`,
    );
  }
}

// 38999 contact current: each reviewed size row must open with the source values.
const contactCurrent = claims.d38999ContactCurrent;
for (const file of contactCurrent.files) {
  for (const {size, crimp, hermetic} of contactCurrent.values) {
    line(file, `| ${size} | ${crimp} A | ${hermetic} A |`);
  }
}

// 38999 shell table: each row must carry the source's fewest and most contacts.
const arrangements = claims.d38999Arrangements;
for (const row of arrangements.values) {
  const passage = line(arrangements.file, `| ${row.shell} | ~`);
  for (const [count, arrangement] of [
    [row.fewest, row.fewestArrangement],
    [row.most, row.mostArrangement],
  ]) {
    assert.ok(
      passage.includes(`${count} (${arrangement})`),
      `${arrangements.file}: shell ${row.shell} should list ${count} (${arrangement})`,
    );
  }
}
console.log(
  'Reviewed claims agree across the M12 tables, Micro-D voltage references, MIL-DTL-26482 durability references and the 38999 contact and arrangement tables.',
);
