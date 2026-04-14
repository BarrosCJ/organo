import './Campo.css';

const Campo = (props) => {

    const aoDigitado = (evento) => {
        props.aoAlterado(evento.target.value);
    }

    return (
        <div className={`campo campo-${props.type}`}>
            <label htmlFor="nome">{props.label}</label>
            <input value={props.valor} onChange={aoDigitado} type={props.type || "text"} id="nome" required={props.obrigatorio} placeholder={props.placeholder} />
        </div>
    )
}

export default Campo;