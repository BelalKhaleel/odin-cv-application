import '../styles/EditSubmitButton.css'

export default function EditSubmitButton({ isEditing, onClick}) {
  return (
    <button type="button" onClick={onClick}>
      {isEditing ? "Submit" : "Edit"}
    </button>
  )
}