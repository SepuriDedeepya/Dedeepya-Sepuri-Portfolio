import { Pipe, PipeTransform } from '@angular/core';
import { GLOSSARY } from '../data/portfolio.data';

export interface Seg {
  t: string;
  tip?: string;
}

const terms = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RE = new RegExp(`(?<![\\w])(${terms.map(escape).join('|')})(?![\\w])`, 'gi');

/** Splits text into plain pieces and glossary terms (which get a hover explanation). */
@Pipe({ name: 'gloss', standalone: true })
export class GlossPipe implements PipeTransform {
  transform(text: string): Seg[] {
    const out: Seg[] = [];
    let last = 0;
    for (const m of text.matchAll(RE)) {
      const i = m.index ?? 0;
      if (i > last) out.push({ t: text.slice(last, i) });
      out.push({ t: m[0], tip: GLOSSARY[m[0].toLowerCase()] });
      last = i + m[0].length;
    }
    if (last < text.length) out.push({ t: text.slice(last) });
    return out;
  }
}
