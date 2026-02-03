import { ASSET_FILTER_HIERARCHY } from '../api/mockData'

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  const categories = Object.keys(ASSET_FILTER_HIERARCHY)

  const filteredCategories = selectedCategory
    ? categories.filter((category) => category === selectedCategory)
    : categories // show all if nothing selected

  return (
    <div className="flex-shrink-0 inline-flex gap-2 rounded-full p-1">
      {filteredCategories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            selectedCategory === category
              ? 'bg-gray-900 text-white'
              : 'text-gray-500 hover:text-gray-900 border border-gray-300'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
