function App() {
  const studentName: string = "Czarina Mae Bagto";
  const course: string = "BSIT";
  const isEnrolled: boolean = true;
  let subjects: string[] = [
    "APPTECH1",
    "DBMWEB1",
    "PROGIT2",
    "NETCOM"
  ];

  return(
    <>
      <h1>{studentName}</h1>
      <p>Course: {course}</p>
      {isEnrolled ? <p>Student is enrolled</p> : <p>Student is not enrolled</p>}
    
      <h2>Subjects</h2>
      <li>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </li>
    </>
  )
}

export default App;