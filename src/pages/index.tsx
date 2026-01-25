import React, { ReactElement } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

// 💎 Data: Define your Stepping Stones here
const Lessons = [
  { title: '🌿 Learning Garden', path: '/docs/Learning%20Garden', desc: 'Start your journey here.' },
  { title: '🍵 Teahouse', path: '/docs/category/teahouse', desc: 'Learn the rules of politeness.' },
  { title: '🏮Night Market', path: '/docs/category/night-market', desc: 'Enter the wild world of slang.' },
];

export default function HomepageFeatures(): ReactElement {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="Learn Mandarin"
      description="Learn Mandarin in the Garden">
      
      {/* The Main Container */}
      <main className={styles.gardenContainer}>
        
        {/* 🌸 The "Genshin" Glass Header */}
        <div className={styles.glassHeader}>
          <h1 className="hero__title">Taozi•Hanyu</h1>
          <p className="hero__subtitle">
          <span className="translation-tooltip" data-tooltip="Come learn Chinese with me!">
            来跟我一起学汉语吧!</span>
          </p>
        </div>

        {/* 🪨 The Stepping Stones Path */}
        <div className={styles.pathContainer}>
          {Lessons.map((lesson, idx) => (
            <Link 
              key={idx} 
              to={lesson.path} 
              className={styles.steppingStone}
            >
              <div className={styles.stoneInner}>
                <h3>{lesson.title}</h3>
                <p>{lesson.desc}</p>
              </div>
            </Link>
          ))}
        </div>

      </main>
    </Layout>
  );
}