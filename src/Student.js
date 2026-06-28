//30.10.2026
export const Student = (props) => {
    return(
      <li>
        <h2>{props.imie} {props.nazwisko}</h2>
        <h3>Kierunek kursu: {props.kierunek_kursu}</h3>
        <h3>Poziom: {props.poziom}</h3>
      </li>
        
    );
}