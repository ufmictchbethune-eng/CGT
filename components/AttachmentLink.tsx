import React from 'react';
import { SiteAttachment } from '../site';

export function isImageAttachment(file: SiteAttachment): boolean {
  return /^data:image\//i.test(file.url) || /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)(?:[?#].*)?$/i.test(file.url || file.name);
}

export const AttachmentLink: React.FC<{ file: SiteAttachment }> = ({ file }) => (
  <div className="space-y-2">
    {isImageAttachment(file) && <img src={file.url} alt={file.name || 'Image jointe'} loading="lazy"
      className="w-full max-h-80 object-contain rounded-xl bg-gray-50" />}
    <a href={file.url} {...(file.url.startsWith('data:') ? { download: file.name || 'fichier' } : { target: '_blank', rel: 'noopener noreferrer' })}
      className="block rounded-xl bg-red-50 text-[#E30613] px-4 py-3 text-xs font-bold break-all">
      {file.name || 'Ouvrir le fichier'}
    </a>
  </div>
);
