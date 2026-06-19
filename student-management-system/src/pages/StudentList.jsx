function StudentList() {
  return (
    <div className="student-list">
      <h1>Student List</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Year</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Rahul Sharma</td>
            <td>BCA</td>
            <td>3rd Year</td>
          </tr>

          <tr>
            <td>2</td>
            <td>Priya Patil</td>
            <td>BBA</td>
            <td>2nd Year</td>
          </tr>

          <tr>
            <td>3</td>
            <td>Amit Joshi</td>
            <td>BSc CS</td>
            <td>1st Year</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;