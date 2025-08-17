import './styles/App.css';
import { useState } from 'react';

// components
import Display from './components/Display';
import Teclado from './components/Teclado';

const App = () => {
    const [display, setDisplay] = useState('0');

    const handleClick = (value: string) => {
        const operadores = ['+', '-', '×', '÷'];

        if (value === 'C') {
            setDisplay('0');
            return;
        }

        if (display === '0') {
            setDisplay(value);
            return;
        }

        const ultimo = display[display.length - 1];
        if (operadores.includes(value) && operadores.includes(ultimo)) {
            return;
        }

        if (value === '=') {
            const expressao = display.replace(/x/g, '*').replace(/÷/g, '/');

            console.log(expressao);
            setDisplay(eval(expressao).toString());
            return;
        }

        setDisplay((prev) => (prev += value));
    };

    return (
        <>
            <h1>Calculadora</h1>

            <div className="container-main">
                <Display value={display} />
                <Teclado Click={handleClick} />
            </div>
        </>
    );
};

export default App;
