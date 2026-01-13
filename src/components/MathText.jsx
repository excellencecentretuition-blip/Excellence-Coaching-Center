import React, { useMemo, useEffect, useState } from 'react';

function sanitizeLatex(input) {
  if (typeof input !== 'string') return '';
  // Normalize and strip common math delimiters; KaTeX renderToString expects raw math, not $...$
  let s = input.trim();
  // Remove \( \) and \[ \] wrappers if present
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, '$1').replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // Remove $$...$$ and $...$ wrappers if present
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, '$1').replace(/\$([\s\S]*?)\$/g, '$1');
  return s;
}

const MathText = ({ text = '' }) => {
  const [katexReady, setKatexReady] = useState(
    typeof window !== 'undefined' && !!window.katex
  );

  useEffect(() => {
    if (katexReady) return;
    let attempts = 0;
    const id = setInterval(() => {
      attempts += 1;
      if (typeof window !== 'undefined' && window.katex) {
        setKatexReady(true);
        clearInterval(id);
      } else if (attempts > 30) {
        clearInterval(id);
      }
    }, 200);
    return () => clearInterval(id);
  }, [katexReady]);

  const html = useMemo(() => {
    const src = sanitizeLatex(text);
    try {
      if (typeof window !== 'undefined' && window.katex && window.katex.renderToString) {
        return window.katex.renderToString(src, {
          throwOnError: false,
          displayMode: false,
          trust: true,
          strict: 'ignore'
        });
      }
    } catch (e) {
      // fall through to plain text
    }
    // Fallback: escape basic HTML and show raw with math delimiters removed
    const safe = (text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\\\(/g, '')
      .replace(/\\\)/g, '')
      .replace(/\\\[/g, '')
      .replace(/\\\]/g, '')
      .replace(/\$\$/g, '')
      .replace(/\$/g, '');
    return safe;
  }, [text]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

export default MathText;


