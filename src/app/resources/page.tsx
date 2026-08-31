'use client';

import { useState } from 'react';
import { FileText, Download, File, Search, FileImage, FileBarChart, Presentation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { resources } from '@/data/resources';
import styles from './page.module.css';

const categories = ['all', 'circular', 'template', 'report', 'official'] as const;

const getFileIcon = (type: string) => {
  if (type.includes('pdf')) return <FileText size={20} />;
  if (type.includes('doc')) return <FileText size={20} />;
  if (type.includes('xls') || type.includes('csv')) return <FileBarChart size={20} />;
  if (type.includes('ppt')) return <Presentation size={20} />;
  if (type.includes('png') || type.includes('jpg')) return <FileImage size={20} />;
  return <File size={20} />;
};

export default function ResourcesPage() {
  const [cat, setCat] = useState<string>('all');
  const [search, setSearch] = useState('');
  
  const filtered = resources.filter(r => {
    if (cat !== 'all' && r.category !== cat) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <motion.div 
          className={styles.container}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.pageTitle}>Document Library</h1>
          <p className={styles.pageSubtitle}>Official resources, templates, circulars, and reports for all clubs.</p>
        </motion.div>
      </header>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <Search size={18} />
            <input 
              className={styles.searchInput} 
              placeholder="Search by filename or title..." 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
            />
          </div>
          
          <div className={styles.filters}>
            {categories.map(c => (
              <button 
                key={c} 
                className={`${styles.filterBtn} ${cat === c ? styles.active : ''}`} 
                onClick={() => setCat(c)}
              >
                {c === 'all' ? 'All Files' : c.charAt(0).toUpperCase() + c.slice(1) + 's'}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.list}>
          <div className={styles.listHeader}>
            <div>Name</div>
            <div>Description</div>
            <div>Type & Size</div>
            <div>Uploaded</div>
            <div style={{ textAlign: 'right' }}>Action</div>
          </div>

          <AnimatePresence mode="popLayout">
            {filtered.map((res, index) => (
              <motion.div 
                key={res.id} 
                className={styles.row}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className={styles.colName}>
                  <div className={styles.docIcon}>
                    {getFileIcon(res.fileType)}
                  </div>
                  <div>
                    <div className={styles.docTitle}>{res.title}</div>
                    <span className={styles.categoryBadge}>{res.category}</span>
                  </div>
                </div>
                
                <div className={styles.colDesc}>{res.description}</div>
                
                <div className={styles.colMeta}>
                  <File size={14} /> {res.fileType.toUpperCase()} • {res.fileSize}
                </div>
                
                <div className={styles.colDate}>
                  {new Date(res.uploadDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                
                <div className={styles.colAction}>
                  <button className={styles.dlBtn} aria-label="Download" onClick={(e) => { e.preventDefault(); /* mock download */ }}>
                    <Download size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No resources found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
