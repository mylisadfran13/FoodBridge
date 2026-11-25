import { useEffect, useState } from 'react';
import { Alert, Button, Empty, Skeleton } from 'antd';
import { listingsApi } from '../shared/api/listings';
import type { Listing, ListingType } from '../entities/listing/types';
import tablecloth from '../assets/tablecloth.jpg';
import ListingCard from '../entities/listing/ListingCard';
import { SearchInput } from '../features/search-listings/SearchInput';
import { FilterPopover } from '../features/filter-listings/FilterPopover';

interface Filters {
  city?: string;
  category?: string;
  type?: ListingType;
}

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>({});
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [cityOptions, setCityOptions] = useState<string[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    listingsApi
      .getFilters()
      .then((data) => {
        if (cancelled) return;
        setCityOptions(data.cities);
        setCategoryOptions(data.categories);
      })
      .catch(() => {
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await listingsApi.list({
          city: filters.city,
          category: filters.category,
          type: filters.type,
          limit: 100,
        });
        if (!cancelled) setListings(data);
      } catch {
        if (!cancelled) setError('Не удалось загрузить объявления');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [filters.city, filters.category, filters.type, refreshKey]);

  const visible = listings.filter(
    (l) => !search || l.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        backgroundImage: `url(${tablecloth})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        padding: '110px 140px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: 12 }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <SearchInput value={search} onChange={setSearch} />
          <FilterPopover
            city={filters.city}
            category={filters.category}
            type={filters.type}
            cityOptions={cityOptions}
            categoryOptions={categoryOptions}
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
        ) : error ? (
          <Alert
            type="error"
            message={error}
            action={
              <Button size="small" onClick={() => setRefreshKey((k) => k + 1)}>
                Повторить
              </Button>
            }
          />
        ) : visible.length === 0 ? (
          <Empty description="Ничего не найдено. Попробуйте изменить фильтры." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {visible.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}