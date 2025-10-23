import Field from "./Field"

const SearchTaskForm = () => {
  return (
    <form className="todo__form">
      <Field 
        className = 'todoo__field'
        label = 'Search task'
        id = 'Search task'
        type = 'search'
      />
    </form>
  )
}

export default SearchTaskForm
