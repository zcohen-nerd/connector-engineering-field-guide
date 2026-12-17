// Add accessible checklist labels and responsive matrix labels to rendered Markdown.
export default function fieldReferenceMarkup() {
  const cells = (node, tag) =>
    node.children.filter((child) => child.tagName === tag);
  const text = (node) =>
    node.type === 'text'
      ? node.value
      : (node.children ?? []).map(text).join('');
  function visit(node) {
    if (
      node.tagName === 'li' &&
      node.properties?.className?.includes('task-list-item')
    ) {
      const labelContent = cells(node, 'p')[0] ?? node;
      const box = cells(labelContent, 'input').find(
        (input) =>
          input.properties.type === 'checkbox' && input.properties.disabled,
      );
      if (box) {
        const label = labelContent.children
          .filter((child) => child.tagName !== 'ul' && child.tagName !== 'ol')
          .map(text)
          .join('')
          .trim();
        if (label) box.properties.ariaLabel = label;
      }
    }
    if (node.tagName === 'table') {
      const header = cells(node, 'thead')[0];
      const titles = header
        ? cells(cells(header, 'tr')[0], 'th').map(text)
        : [];
      if (
        titles.length === 11 &&
        titles[0] === 'Family' &&
        titles[9] === 'Common mistakes'
      ) {
        node.properties = {
          ...node.properties,
          className: ['cn-comparison'],
          role: 'table',
          ariaLabel: 'Connector family comparison',
        };
        header.properties = {...header.properties, role: 'rowgroup'};
        cells(header, 'tr')[0].properties = {role: 'row'};
        for (const cell of cells(cells(header, 'tr')[0], 'th'))
          cell.properties = {role: 'columnheader', scope: 'col'};
        for (const body of cells(node, 'tbody')) {
          body.properties = {role: 'rowgroup'};
          for (const row of cells(body, 'tr')) {
            row.properties = {role: 'row'};
            cells(row, 'td').forEach((cell, i) => {
              if (i === 0) {
                cell.tagName = 'th';
                cell.properties = {role: 'rowheader', scope: 'row'};
                return;
              }
              cell.properties = {role: 'cell'};
              cell.children.unshift({
                type: 'element',
                tagName: 'span',
                properties: {
                  className: ['cn-comparison-label'],
                  ariaHidden: 'true',
                },
                children: [{type: 'text', value: titles[i]}],
              });
            });
          }
        }
        return;
      }
    }
    for (const child of node.children ?? []) visit(child);
  }
  return visit;
}
