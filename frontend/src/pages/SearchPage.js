import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { professionalsAPI } from '../services/api';
import ProfessionalCard from '../components/ProfessionalCard';
import { SkeletonCard, EmptyState, Spinner } from '../components/UI';

const COUNTRIES = ['USA','UK','Canada','Germany','Australia','Japan','France','Singapore','UAE','Netherlands'];
const LANGUAGES = ['English','Spanish','French','German','Japanese','Arabic','Mandarin','Portuguese'];
const ROLES = ['Developer','Designer','Lawyer','Doctor','Consultant','HR','Freelancer'];
const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'reviews', label: 'Most Reviews' },
  { value: 'projects', label: 'Most Projects' },
  { value: 'rate_asc', label: 'Rate: Low to High' },
  { value: 'rate_desc', label: 'Rate: High to Low' },
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState(searchParams.get('q') || '');

  const [filters, setFilters] = useState({
    country: searchParams.get('country') || '',
    role: searchParams.get('role') || '',
    language: '',
    minRate: '',
    maxRate: '',
    minRating: '',
    available: false,
    verified: searchParams.get('verified') === 'true',
    sort: searchParams.get('sort') || 'rating',
  });

  const fetchResults = useCallback(async () => {
    setLoading(true);
    try {
      const params = { q: search, page, limit: 12, ...filters };
      Object.keys(params).forEach(k => !params[k] && delete params[k]);
      const { data } = await professionalsAPI.list(params);
      setResults(data.professionals);
      setTotal(data.total);
    } catch {}
    finally { setLoading(false); }
  }, [search, filters, page]);

  useEffect(() => { fetchResults(); }, [fetchResults]);

  const setFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ country:'',role:'',language:'',minRate:'',maxRate:'',minRating:'',available:false,verified:false,sort:'rating' });
    setSearch('');
    setPage(1);
  };

  const activeFilterCount = Object.values(filters).filter(v => v && v !== 'rating').length;

  return (
    <div className="animate-fade">
      {/* Header */}
      <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)', padding: '20px 24px' }}>
        <div className="container">
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>Find Talent</h1>
          <div className="flex gap-3">
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="input" style={{ paddingLeft: 42, paddingRight: 12 }} placeholder="Search by name, skill, or profession..."
                value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            </div>
            <button className="btn btn-secondary" style={{ gap: 8, position: 'relative' }} onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} /> Filters
              {activeFilterCount > 0 && (
                <span style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, background: 'var(--primary)', color: 'white', borderRadius: '50%', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{activeFilterCount}</span>
              )}
            </button>
            <select className="input" style={{ width: 'auto', cursor: 'pointer' }} value={filters.sort} onChange={e => setFilter('sort', e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div style={{ marginTop: 16, padding: 20, background: 'var(--bg-secondary)', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div className="grid-4 gap-4">
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Country</label>
                  <select className="input" value={filters.country} onChange={e => setFilter('country', e.target.value)}>
                    <option value="">All Countries</option>
                    {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Role</label>
                  <select className="input" value={filters.role} onChange={e => setFilter('role', e.target.value)}>
                    <option value="">All Roles</option>
                    {ROLES.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Language</label>
                  <select className="input" value={filters.language} onChange={e => setFilter('language', e.target.value)}>
                    <option value="">All Languages</option>
                    {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Min Rating</label>
                  <select className="input" value={filters.minRating} onChange={e => setFilter('minRating', e.target.value)}>
                    <option value="">Any Rating</option>
                    <option value="4.5">4.5+ ⭐⭐⭐⭐⭐</option>
                    <option value="4">4.0+ ⭐⭐⭐⭐</option>
                    <option value="3">3.0+ ⭐⭐⭐</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Min Rate ($/hr)</label>
                  <input className="input" type="number" placeholder="0" value={filters.minRate} onChange={e => setFilter('minRate', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Max Rate ($/hr)</label>
                  <input className="input" type="number" placeholder="Any" value={filters.maxRate} onChange={e => setFilter('maxRate', e.target.value)} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'flex-end', paddingBottom: 4 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
                    <input type="checkbox" checked={filters.verified} onChange={e => setFilter('verified', e.target.checked)} />
                    Verified Only
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
                    <input type="checkbox" checked={filters.available} onChange={e => setFilter('available', e.target.checked)} />
                    Available Now
                  </label>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 4 }}>
                  <button className="btn btn-ghost btn-sm" onClick={clearFilters} style={{ gap: 6 }}>
                    <X size={14} /> Clear all
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="page-body">
        <div className="container">
          <div className="flex justify-between items-center mb-4">
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              {loading ? 'Searching...' : <><strong>{total}</strong> professionals found</>}
            </p>
            {activeFilterCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters} style={{ gap: 6, color: 'var(--error)' }}>
                <X size={14} /> Clear filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid-3">{[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}</div>
          ) : results.length === 0 ? (
            <EmptyState icon="🔍" title="No professionals found" message="Try adjusting your search or filters"
              action={<button className="btn btn-primary" onClick={clearFilters}>Clear filters</button>} />
          ) : (
            <>
              <div className="grid-3">
                {results.map(p => <ProfessionalCard key={p.id} professional={p} />)}
              </div>
              {total > 12 && (
                <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Previous</button>
                  <span style={{ padding: '10px 16px', fontSize: 14, color: 'var(--text-secondary)' }}>Page {page}</span>
                  <button className="btn btn-secondary" disabled={page * 12 >= total} onClick={() => setPage(p => p + 1)}>Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
