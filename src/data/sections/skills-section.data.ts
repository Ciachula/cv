import type { SkillsSection } from '@/types/sections/skills-section.types';
import type { ReadonlyDeep } from 'type-fest';
import {
  airflow,
  azureDevOps,
  azureSqlDatabase,
  databricks,
  dax,
  dbt,
  docker,
  duckdb,
  Excel,
  excelVBA,
  figma,
  git,
  githubActions,
  microsoftAzure,
  microsoftFabric,
  oracle,
  pandas,
  postgreSql,
  powerApps,
  powerAutomate,
  powerBI,
  powerpoint,
  powerQuery,
  pyspark,
  python,
  snowflake,
  sql,
  sqlServer,
  ssis,
  ssrs,
  tableau,
} from '../helpers/skills';

const skillsSectionData = {
  config: {
    title: 'Skills',
    slug: 'skills',
    icon: 'fa6-solid:bars-progress',
    visible: true,
  },
  skillSets: [
    {
      title: 'Data Engineering & Analytics Engineering',
      skills: [
        sql({
          level: 4,
          description:
            '• Data modelling: staging → intermediate → marts\n• Star schemas with fact, dimension and bridge tables\n• Incremental loads (merge) and data quality checks',
        }),
        microsoftFabric({
          level: 5,
          description: '• Automating reporting processes with Fabric tools\n• Building scalable data solutions with PySpark notebooks',
        }),
        pyspark({
          level: 3,
          description: '• Data transformations in Microsoft Fabric notebooks\n• Automating reporting processes',
        }),
        python({
          level: 3,
          description: '• Data cleaning, feature engineering and statistical analysis\n• Data ingestion scripts for pipelines\n• Environment management with uv',
        }),
        dbt({
          level: 3,
          description:
            '• Medallion layers and tested star schemas\n• SCD2 snapshots and incremental models\n• Custom macros, Jinja, packages and seeds\n• Generic, singular and custom tests\n• dev/prod environments and dbt Docs',
        }),
        databricks({
          level: 2,
          description: '• Unity Catalog with separate dev and prod catalogs\n• Scheduled Databricks Jobs running dbt nightly\n• SQL warehouse and ingestion notebooks',
        }),
        duckdb({
          level: 2,
          description: '• Local data warehouse for a dbt pipeline\n• Published warehouse queryable with a single ATTACH',
        }),
        sqlServer({
          level: 4,
          description: '• Querying and preparing data for reports\n• Data models built from multiple sources',
        }),
        oracle({
          level: 3,
          description: '• Querying data for finance and operations reporting\n• Oracle Business Intelligence',
        }),
        ssis({
          level: 2,
          description: '• ETL packages loading data for reporting',
        }),
        azureSqlDatabase({
          level: 2,
          description: '• Working with cloud data sources for reporting and automation',
        }),
        git({
          level: 3,
          description: '• Version control for dbt and Python projects on GitHub',
        }),
        githubActions({
          level: 2,
          description: '• CI/CD: build, test and publish a dbt pipeline on every push\n• Scheduled weekly pipeline runs',
        }),
        azureDevOps({
          level: 2,
          description: '• Work item tracking and collaboration in the reporting team',
        }),
      ],
    },
    {
      title: 'BI & Data Analysis',
      skills: [
        powerBI({
          level: 5,
          description:
            '• Designing and maintaining advanced reports for business stakeholders\n• Data modelling from multiple sources\n• Report improvements and data validation\n• Running Power BI training sessions for end users',
        }),
        dax({
          level: 5,
          description: '• Writing and optimizing measures\n• Calculations for financial and sales reporting',
        }),
        powerQuery({
          level: 5,
          description: '• Data import, cleaning and transformation from multiple sources',
        }),
        ssrs({
          level: 5,
          description: '• Building and maintaining paginated reports',
        }),
        Excel({
          level: 5,
          description: '• Ad-hoc analyses and controlling statements\n• Budget preparation support',
        }),
        excelVBA({
          level: 5,
          description: '• Automating repetitive reporting tasks with macros',
        }),
        pandas({
          level: 3,
          description: '• Data cleaning and feature engineering\n• Exploratory and statistical analysis of time series',
        }),
        tableau({
          level: 2,
          description: '• Building basic dashboards and visualizations',
        }),
        figma({
          level: 3,
          description: '• Designing report layouts and dashboard mock-ups',
        }),
        powerpoint({
          level: 4,
          description: '• Presenting analysis results and training materials to stakeholders',
        }),
      ],
    },
    {
      title: 'Automation',
      skills: [
        powerAutomate({
          level: 4,
          description: '• Automating reporting workflows and notifications',
        }),
        powerApps({
          level: 2,
          description: '• Simple business apps for data entry',
        }),
      ],
    },
    {
      title: 'I want to learn',
      skills: [snowflake(), airflow(), docker(), microsoftAzure(), postgreSql()],
    },
    {
      title: 'I speak',
      skills: [
        { icon: 'circle-flags:pl', name: 'Polish - native' },
        { icon: 'circle-flags:us', name: 'English - B2' },
        { icon: 'circle-flags:es-variant', name: 'Spanish - B1' },
      ],
    },
  ],
} as const satisfies ReadonlyDeep<SkillsSection>;

export default skillsSectionData;
