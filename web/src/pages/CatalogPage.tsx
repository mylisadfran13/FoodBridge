import { useState, useEffect } from 'react';
import { Skeleton, Empty } from 'antd';
import { listings } from '../mock/listings';
import tablecloth from '../assets/tablecloth.jpg';
import ListingCard from '../entities/listing/ListingCard';
import { SearchInput } from '../features/search-listings/SearchInput';
import { FilterPopover } from '../features/filter-listings/FilterPopover';

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<{ city?: string; category?: string; type?: string }>({});
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredListings = listings.filter((listing) => {
    if (search && !listing.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filters.city && listing.city !== filters.city) return false;
    if (filters.type && listing.type !== filters.type) return false;
    if (filters.category && listing.category !== filters.category) return false;
    return true;
  });

  return (
    <div style={{
      flex: 1, minHeight: 0,
      backgroundImage: `url(${tablecloth})`,
      backgroundSize: '100% 100%',
      backgroundRepeat: 'no-repeat',
      display: 'flex', flexDirection: 'column',
      padding: '110px 140px', boxSizing: 'border-box',
    }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: 12 }}>
        
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <SearchInput value={search} onChange={setSearch} />
          <FilterPopover
            city={filters.city}
            category={filters.category}
            type={filters.type}
            onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
            open={filtersOpen}
            onOpenChange={setFiltersOpen}
          />
        </div>
        
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Skeleton active paragraph={{ rows: 2 }} />
            <Skeleton active paragraph={{ rows: 2 }} />
            </div>
            ) : filteredListings.length === 0 ? (
            <Empty description="Ничего не найдено. Попробуйте изменить фильтры." />
          ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
              ))}
              </div>
            )}
      
      </div>
    </div>
  );
}