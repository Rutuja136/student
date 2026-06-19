function AddStudent() {
  return (
    <div className="add-student">
      <h1>Add Student</h1>

      <form>
        <input type="text" placeholder="Enter Name" />
        <input type="text" placeholder="Enter Course" />
        <input type="number" placeholder="Enter Year" />

        <button>Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;