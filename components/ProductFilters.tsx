'use client'

import { useState } from 'react'

interface Filters {
  region: string[]
  weaveType: string[]
  material: string[]
  sortBy: string
}

interface ProductFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

const regions = ['Kashmir', 'Jaipur', 'Agra']
const weaveTypes = ['hand-knotted', 'hand-tufted']
const materials = ['silk', 'wool', 'pashmina']
const sortOptions = [
  { value: 'curated', label: 'Curated' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
]

export default function ProductFilters({
  filters,
  onFiltersChange,
}: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleFilter = (
    category: 'region' | 'weaveType' | 'material',
    value: string
  ) => {
    const current = filters[category]
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onFiltersChange({ ...filters, [category]: updated })
  }

  const clearFilters = () => {
    onFiltersChange({
      region: [],
      weaveType: [],
      material: [],
      sortBy: 'curated',
    })
  }

  const hasActiveFilters =
    filters.region.length > 0 ||
    filters.weaveType.length > 0 ||
    filters.material.length > 0

  return (
    <div className="mb-12">
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden w-full flex items-center justify-between font-sans text-sm uppercase tracking-wider text-indigo-deep border-b border-indigo-deep/20 pb-4 mb-6"
      >
        <span>Filters & Sort</span>
        <span className="text-gold-antique">{isOpen ? '−' : '+'}</span>
      </button>

      {/* Filters Panel */}
      <div
        className={`${
          isOpen ? 'block' : 'hidden'
        } md:block space-y-8 md:space-y-12`}
      >
        {/* Sort */}
        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-indigo-deep/70 mb-3">
            Sort
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              onFiltersChange({ ...filters, sortBy: e.target.value })
            }
            className="w-full md:w-auto px-4 py-2 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-indigo-deep/70 mb-3">
            Region
          </label>
          <div className="space-y-2">
            {regions.map((region) => (
              <label
                key={region}
                className="flex items-center cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.region.includes(region)}
                  onChange={() => toggleFilter('region', region)}
                  className="w-4 h-4 border-indigo-deep/30 text-gold-antique focus:ring-gold-antique focus:ring-offset-0"
                />
                <span className="ml-3 font-sans text-sm text-indigo-deep/80 group-hover:text-indigo-deep transition-colors">
                  {region}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Weave Type */}
        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-indigo-deep/70 mb-3">
            Weave Type
          </label>
          <div className="space-y-2">
            {weaveTypes.map((type) => (
              <label
                key={type}
                className="flex items-center cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.weaveType.includes(type)}
                  onChange={() => toggleFilter('weaveType', type)}
                  className="w-4 h-4 border-indigo-deep/30 text-gold-antique focus:ring-gold-antique focus:ring-offset-0"
                />
                <span className="ml-3 font-sans text-sm text-indigo-deep/80 group-hover:text-indigo-deep transition-colors capitalize">
                  {type.replace('-', ' ')}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Material */}
        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-indigo-deep/70 mb-3">
            Material
          </label>
          <div className="space-y-2">
            {materials.map((material) => (
              <label
                key={material}
                className="flex items-center cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.material.includes(material)}
                  onChange={() => toggleFilter('material', material)}
                  className="w-4 h-4 border-indigo-deep/30 text-gold-antique focus:ring-gold-antique focus:ring-offset-0"
                />
                <span className="ml-3 font-sans text-sm text-indigo-deep/80 group-hover:text-indigo-deep transition-colors capitalize">
                  {material}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="font-sans text-sm text-indigo-deep/70 hover:text-indigo-deep transition-colors underline"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  )
}

