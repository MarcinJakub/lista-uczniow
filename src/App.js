import logo from './logo.svg';
import './App.css';
import {use, useState} from "react";
import {Student} from "./Student";
import {Form} from "./Form";
import 'bootstrap/dist/css/bootstrap.css';
import {EditForm} from "./EditForm";

const listaUczniow = [
  {
    id: 1,
    imie: "Łukasz",
    nazwisko: "Brzeziński",
    kierunek_kursu: "Angular",
    poziom: "podstawowy"
  },
  {
    id: 2,
    imie: "Adrian",
    nazwisko: "Częstochowski",
    kierunek_kursu: "React.js",
    poziom: "podstawowy"
  },
  {
    id: 3,
    imie: "Grzegorz",
    nazwisko: "Frankowski",
    kierunek_kursu: "C++",
    poziom: "podstawowy"
  },
];

function App() {
  const [students, setStudents] = useState(listaUczniow);
  const [isFormShown, setIsFormShown] = useState(false);
  const [editForm, setIsEditForm] = useState(false);
  const [editId, setEditId] = useState("");
  const [imie, setImie] = useState("");
  const [nazwisko, setNazwisko] = useState("");

  const filteredStudents = students.filter(s =>
    s.imie.toLowerCase().includes(imie.toLowerCase()) && s.nazwisko.toLowerCase().includes(nazwisko.toLowerCase())
  );


  const handleShowFormClick = () => setIsFormShown(true);
  const handleShowEditForm = (id) => {
    setIsEditForm(true);
    setEditId(id);
  }

  const addStudent = (data) => {
    const newId = Math.max(...students.map(s => s.id), 0) + 1;
    const newStudent = {
      ...data,
      id: newId,
    };
    setStudents([...students, newStudent]);
    setIsFormShown(false);
  }

  const HandleDelete = (id) => {
    setStudents(students.filter(student => student.id !== id));
  }

  function handleNameChange(e) {
    setImie(e.target.value);
  }

  function handleSurnameChange(e) {
    setNazwisko(e.target.value);
  }

  return (
    <div className="App">
      <h1>Lista uczniów</h1>
      { isFormShown ?
          /*editForm ?
              (<EditForm onEditStudent={ }/>)
              :*/
          (<Form onAddStudent={ addStudent }/>)
          :
          (<button className="btn btn-primary" onClick={handleShowFormClick}>Dodaj</button>)
      }
      <h3>Wyszukaj</h3>
      <label className="form-label">Imię: </label>
      <input type="text" name="imie" onChange={handleNameChange}/><br/>
      <label className="form-label">Nazwisko: </label>
      <input type="text" name="nazwisko" onChange={handleSurnameChange} />
      <ul className="container align-content-">
        {
          imie.length > 0 || nazwisko.length > 0 ?
              filteredStudents.map((student) => (
                <div className="bg-info-subtle border border-primary border-2 rounded-4 p-2 m-3 col-8 mx-auto">
                  <Student
                    imie = {student.imie}
                    nazwisko = {student.nazwisko}
                    kierunek_kursu = {student.kierunek_kursu}
                    poziom = {student.poziom}
                  />
                  <button className="btn bg-danger border-white border-1 text-white"
                    onClick={() => {HandleDelete(student.id)}}>
                    Usuń
                  </button>
                </div>
              )) :
              students.map((student) => (
                  <div className="bg-info-subtle border border-primary border-2 rounded-4 p-2 m-3 col-8 mx-auto">
                    <Student
                        imie = {student.imie}
                        nazwisko = {student.nazwisko}
                        kierunek_kursu = {student.kierunek_kursu}
                        poziom = {student.poziom}
                    />
                    <button className="btn bg-danger border-white border-1 text-white"
                            onClick={() => {HandleDelete(student.id)}}>
                      Usuń
                    </button>
                  </div>
              ))
        }
    </ul>
    </div>
  );
}

export default App;
