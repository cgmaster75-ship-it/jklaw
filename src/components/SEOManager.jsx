import { useEffect } from 'react';

export default function SEOManager({ title, description }) {
  useEffect(() => {
    document.title = `${title} | JK LAW Advisor สำนักงานทนายความ`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }, [title, description]);
  return null;
}