import { Link } from 'react-router-dom'
import type { Category } from '../types/api'

interface Props {
  category: Category
}

export default function CategoryCard({ category }: Props) {
  return (
    <Link to={`/categories/${category.id}`} className="category-card">
      <h3>{category.name}</h3>
      {category.description && <p>{category.description}</p>}
    </Link>
  )
}
