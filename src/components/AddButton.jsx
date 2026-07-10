import '../styles/AddButton.css'

export default function AddButton ({ isEditing, onClick }) {
  return (
    <button
      className={isEditing ? "display-none" : "add-btn"}
      type="button"
      onClick={onClick}
    >
      Add
    </button>
  );
}