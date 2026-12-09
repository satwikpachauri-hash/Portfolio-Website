import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '72vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 64px',
        textAlign: 'center',
        backgroundColor: 'var(--bg)',
        color: 'var(--text-primary)',
      }}
    >
      <h1
        className="font-display"
        style={{
          fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
          fontWeight: 500,
          margin: '0 0 16px',
          letterSpacing: '-0.02em',
        }}
      >
        This page doesn&apos;t exist.
      </h1>
      <Link
        to="/"
        className="font-body"
        style={{
          fontSize: '0.95rem',
          color: 'var(--text-muted)',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
        }}
      >
        Return home
      </Link>
    </main>
  );
}
