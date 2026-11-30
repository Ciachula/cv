import type { PortfolioSection } from '@/types/sections/portfolio-section.types';
import type { ReadonlyDeep } from 'type-fest';
import { colab, github } from '../helpers/links';
import { databricks, dbt, duckdb, githubActions, pandas, python, scipy, sql } from '../helpers/skills';

const portfolioSectionData = {
  config: {
    title: 'Projects',
    slug: 'projects',
    icon: 'fa6-solid:rocket',
    visible: true,
    screenshots: {
      title: 'Screenshots',
      icon: 'fa6-solid:images',
    },
  },
  projects: [
    {
      name: 'Production Job Postings Pipeline',
      dates: [new Date('2026-11'), new Date('2026-11')],
      details: [{ label: 'Category', value: ['Data engineering', 'Data warehouse'] }],
      description: `A production-grade **dbt pipeline on Databricks** that processes **843,097 raw job posting scrapes** and is rebuilt every night by a scheduled Databricks Job with **no secrets stored anywhere**.

- Medallion layers (raw → staging → intermediate → marts) modelled into a **tested star schema** of 491,140 jobs
- A year of salary history kept with **SCD2 snapshots** (504,591 version rows)
- **Incremental** fact table, custom macros, generic/singular/custom tests, separate \`dev\` and \`prod\` catalogs in Unity Catalog
- Documentation published as a live dbt Docs site`,
      tagsList: {
        title: 'Technologies',
        tags: [dbt(), databricks(), sql(), python()],
      },
      links: [github({ url: 'https://github.com/Ciachula/dbt-databricks-pipeline' })],
    },
    {
      name: 'Automated Job Postings Pipeline',
      dates: [new Date('2026-11'), new Date('2026-11')],
      details: [{ label: 'Category', value: ['Data engineering', 'CI/CD'] }],
      description: `A fully automated **dbt + DuckDB** pipeline that turns **~692k real job postings** into tested, documented analytical marts.

- Declared sources → cleaned staging views → insight marts, with \`unique\` / \`not_null\` tests on every mart grain
- **GitHub Actions** rebuilds and tests everything on every push and every Monday
- Publishes a live dbt Docs site and the finished warehouse, which anyone can query with a single DuckDB \`ATTACH\``,
      tagsList: {
        title: 'Technologies',
        tags: [dbt(), duckdb(), githubActions(), sql(), python()],
      },
      links: [github({ url: 'https://github.com/Ciachula/dbt-duckdb-pipeline' })],
    },
    {
      name: 'Dino Polska (DNP) Stock Analysis',
      dates: [new Date('2026-08'), new Date('2026-08')],
      details: [{ label: 'Category', value: ['Data analysis', 'Statistics'] }],
      description: `A statistical analysis of **Dino Polska S.A.** daily stock data (~2,300 trading days, from the 2017 IPO to August 2026).

- Data cleaning and feature engineering: daily returns, moving averages (MA, EMA), MACD and RSI
- Exploratory analysis of price, trading volume and momentum indicators
- Return distribution (skewness, kurtosis) and correlation analysis, summarised in plain-language insights`,
      tagsList: {
        title: 'Technologies',
        tags: [python(), pandas(), scipy()],
      },
      links: [colab({ url: 'https://colab.research.google.com/drive/16e2xFh0XwdE-3F6Mlq6Us-_y1XnaNuar' })],
    },
  ],
} as const satisfies ReadonlyDeep<PortfolioSection>;

export default portfolioSectionData;
