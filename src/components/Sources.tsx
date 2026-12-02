import { ExternalLink } from 'lucide-react';
import { book } from '../data';

export default function Sources({ ids = Object.keys(book.sources) }: { ids?: string[] }) {
  return <ul className="source-list" lang="fr" dir="ltr">
    {ids.map(id => {
      const { title, url } = book.sources[id];
      return <li key={id}><a href={url} target="_blank" rel="noopener noreferrer">{title}<ExternalLink size={14} /></a></li>;
    })}
  </ul>;
}
