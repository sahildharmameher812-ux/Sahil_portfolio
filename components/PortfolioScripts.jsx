'use client';
import { useEffect } from 'react';
import initPortfolio from '../lib/portfolio';

let started = false; // dev mode me effect do baar chalta hai

export default function PortfolioScripts() {
  useEffect(() => {
    if (started) return;
    started = true;
    initPortfolio();
  }, []);
  return null;
}
