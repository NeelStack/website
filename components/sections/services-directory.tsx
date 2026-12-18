'use client'

import { useSearchParams } from 'next/navigation'
import { CategoryFilter } from '@/components/ui/category-filter'
import { ServiceDirectoryItem } from '@/components/ui/service-directory-item'
import { SERVICES, SERVICE_CATEGORIES } from '@/constants/services'

/**
 * Interactive client wrapper for the /services directory filter.
 * Reading searchParams here (inside <Suspense>) lets /services remain statically
 * generated while still supporting shareable ?category= links.
 */
export function ServicesDirectory() {
  const searchParams = useSearchParams()
  const category = searchParams.get('category') ?? undefined

  const activeCategory =
    category && SERVICE_CATEGORIES.includes(category as (typeof SERVICE_CATEGORIES)[number])
      ? category
      : 'All'

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase())

  return (
    <>
      <CategoryFilter
        categories={SERVICE_CATEGORIES}
        active={activeCategory}
      />

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {filtered.length} {filtered.length === 1 ? 'service' : 'services'} found
        {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
      </p>

      <h2 id="services-list-heading" className="sr-only">
        Services list
      </h2>
      <div className="border-t border-border/60">
        {filtered.map((service, index) => (
          <ServiceDirectoryItem
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </div>
    </>
  )
}
