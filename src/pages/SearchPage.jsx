// SearchPage — Main page
// Composes SearchForm + RecipeGrid components

import RecipeTile from "../components/RecipeTile/RecipeTile"


function SearchPage() {
  return (
    <div>
      <h1>Search Recipes</h1>
      <p>SearchPage placeholder — will contain SearchForm and RecipeGrid</p>
      <RecipeTile />
    </div>
  )
}

export default SearchPage
