import React from 'react'
import { clsx } from 'clsx'
import { MuiChipsInput } from 'mui-chips-input'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import '@site/src/css/index.css'
import styles from './index.module.css'

const HomepageHeader = () => {
  const { siteConfig } = useDocusaurusContext()
  const logoUrl = useBaseUrl('/img/logo.png')
  const [chips, setChips] = React.useState(['Apple', 'Peach', 'Banana'])

  const handleChange = (newChips: string[]) => {
    setChips(newChips)
  }

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img src={logoUrl} alt="Logo" width={120} height={120} />
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          A chips input designed for the React library{' '}
          <Link target="_blank" href="https://mui.com">
            MUI
          </Link>
          .
        </p>
        <MuiChipsInput
          label="Fruits"
          value={chips}
          onChange={handleChange}
          helperText={chips.length > 0 ? 'Double click to edit a chip' : ''}
        />
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  )
}

const Home = () => {
  const { siteConfig } = useDocusaurusContext()

  return (
    <Layout description={siteConfig.tagline}>
      <HomepageHeader />
    </Layout>
  )
}

// oxlint-disable-next-line import/no-default-export -- Docusaurus reads the default export of a page
export default Home
