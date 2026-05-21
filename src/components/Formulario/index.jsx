import { useState, useEffect } from "react";

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');
    //Com [] só funciona quando é carregado o componente
    useEffect (() => {
        console.log('O componente iniciou');
        //Para quando finalizar algum componente
        return () => {
            console.log('O componente finalizou');
        }
    }, []);
    //Aplicando a função somente quando nome for alterado
    useEffect (() => {
        console.log('O estado nome mudou');
    }, [nome]);
    //Aplicando a função com diversas variaveis
    useEffect (() => {
        console.log('Materia A mudou para: ' + materiaA);
    },[materiaA, materiaB, materiaC]);

    const alteraNome = (evento) => {
        setNome(estadoAnterior => {
            return evento.target.value
        })
    }

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7) {
            return (
                <p>Você foi aprovado !</p>
            )
        } else {
            return (
                <p>Você não foi aprovado !</p>
            )
        }
    }

    return (
        <form>
            <ul>
                {[1, 2, 3, 4, 5].map(item => (
                    <li key={item}>{item}</li>
                ))}
            </ul>        

            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota matéria A" onChange={({target}) => setMateriaA(parseInt(target.value))} />
            <input type="number" placeholder="Nota matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))} />
            {renderizaResultado()}
        </form>
    )
}

export default Formulario;