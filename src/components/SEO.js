import React from 'react';
import { Helmet } from 'react-helmet-async';
import { profile } from '../data/portfolio';

const SITE_NAME = 'Ryan Yang 技术博客';
const SITE_URL = profile.blog;
const DEFAULT_DESCRIPTION = profile.summary;
const DEFAULT_OG_IMAGE = `${SITE_URL}/Ryan.png`;

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = '',
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  canonicalUrl,
  articlePublishedTime,
  articleModifiedTime,
  jsonLd
}) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = canonicalUrl || `${SITE_URL}${typeof window !== 'undefined' ? window.location.pathname : ''}`;
  const imageUrl = new URL(ogImage || DEFAULT_OG_IMAGE, SITE_URL).href;

  return (
    <Helmet>
      {/* 基础 Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="zh_CN" />

      {/* 文章类型额外 Meta */}
      {ogType === 'article' && articlePublishedTime && <meta property="article:published_time" content={articlePublishedTime} />}
      {ogType === 'article' && articleModifiedTime && <meta property="article:modified_time" content={articleModifiedTime} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* JSON-LD 结构化数据 */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
