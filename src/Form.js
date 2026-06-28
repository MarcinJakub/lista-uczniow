import {use, useState} from "react";

//30.10.2026

export const Form = ({onAddStudent}) => {
    const [id, setId] = useState(0);
    const [imie, setImie] = useState("");
    const [nazwisko, setNazwisko] = useState("");
    const [kierunek_kursu, setKierunek] = useState("");
    const [poziom, setPoziom] = useState("");

    return(
        <form onSubmit={(e) => {
            e.preventDefault();
            // eslint-disable-next-line no-undef
            onAddStudent({imie, nazwisko, kierunek_kursu, poziom});
        }}>
            <label>Imię: </label>
            <input
                type="text"
                name="imie"
                onChange={(e) => {
                    setImie(e.target.value);
                }}
                placeholder="Imię"
            /><br/>
            <label>Nazwisko: </label>
            <input
                type="text"
                name="nazwisko"
                onChange={(e) => {
                    setNazwisko(e.target.value);
                }}
                placeholder="Nazwisko"
            /><br/>
            <label>Kierunek kursu: </label>
            <input
                type="text"
                name="kierunek_kursu"
                onChange={(e) => {
                    setKierunek(e.target.value);
                }}
                placeholder="Kierunek kursu"
            /><br/>
            <label>Poziom: </label>
            <input
                type="text"
                name="poziom"
                onChange={(e) => {
                    setPoziom(e.target.value);
                }}
                placeholder="Poziom"
            /><br/>
            <input type="submit" value="zapisz"/>
        </form>
    );
}