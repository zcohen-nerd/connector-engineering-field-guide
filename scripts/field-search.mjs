import {createHash} from 'node:crypto';
import {readdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {DEFAULT_PARSE_FRONT_MATTER, parseMarkdownFile} from '@docusaurus/utils';

const aliases = {
  '/deutsch': 'Deutsch DT DT04 DT06 DT06-3S DTM DTP wedgelock W3P W3S',
  '/tools/deutsch-decode-worksheet': 'W3S W3P DT06-3S DT04 DT06 wedgelock',
  '/hobby/jst-is-not-one-connector': 'JST 2.54 JST 2.5 JST 2.0 JST 1.25',
  '/hobby/jst-xh': 'JST 2.54 JST 2.5 balance plug',
  '/hobby/families': 'FFC FPC ZIF flat flex',
};

export default function fieldSearch({siteDir, siteConfig}) {
  const docsDir = join(siteDir, 'docs');
  let asset;
  return {
    name: 'field-search',
    getPathsToWatch() {
      return [join(docsDir, '**/*.{md,mdx}')];
    },
    async loadContent() {
      const paths = (await readdir(docsDir, {recursive: true}))
        .filter((path) => /\.mdx?$/.test(path))
        .sort();
      return Promise.all(
        paths.map(async (path) => {
          const filePath = join(docsDir, path);
          const {frontMatter, content, contentTitle} = await parseMarkdownFile({
            filePath,
            fileContent: await readFile(filePath, 'utf8'),
            parseFrontMatter:
              siteConfig.markdown.parseFrontMatter ??
              DEFAULT_PARSE_FRONT_MATTER,
            removeContentTitle: true,
          });
          const {slug, description} = frontMatter;
          if (typeof slug !== 'string' || !slug.startsWith('/')) {
            throw new Error(`Search: add an explicit absolute slug to ${path}`);
          }
          // Keep the index readable in dev and remove link targets from matching.
          const body = content
            .replace(/<!--[^]*?-->/g, ' ')
            .replace(/https?:\/\/[^\s)>]+/g, ' ')
            .replace(/\]\([^\n)]*\)/g, ']')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .toLowerCase();
          return {
            url: slug,
            title: frontMatter.title ?? contentTitle ?? path,
            description: description ?? '',
            aliases: aliases[slug] ?? '',
            body,
          };
        }),
      );
    },
    async contentLoaded({content, actions}) {
      const index = JSON.stringify(content);
      const key = createHash('sha256').update(index).digest('hex').slice(0, 16);
      asset = {path: `assets/search/field-search-${key}.json`, index};
      const searchConfig = await actions.createData(
        'field-search-config.json',
        JSON.stringify({indexPath: `/${asset.path}`}),
      );
      actions.addRoute({
        path: `${siteConfig.baseUrl}search`,
        component: '@site/src/components/FieldSearch/index.tsx',
        exact: true,
        modules: {searchConfig},
      });
    },
    configureWebpack(_, isServer) {
      if (isServer) return {};
      return {
        plugins: [
          {
            apply(compiler) {
              const name = 'FieldSearchIndex';
              compiler.hooks.thisCompilation.tap(name, (compilation) => {
                const {Compilation, sources} = compiler.webpack;
                compilation.hooks.processAssets.tap(
                  {name, stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL},
                  () => {
                    compilation.emitAsset(
                      asset.path,
                      new sources.RawSource(asset.index),
                    );
                  },
                );
              });
            },
          },
        ],
      };
    },
  };
}
