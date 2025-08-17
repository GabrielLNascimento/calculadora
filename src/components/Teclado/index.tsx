import styles from './styles.module.css';

type ITecladoProps = {
    Click: (value: string) => void;
};

export default function Teclado({ Click }: ITecladoProps) {
    const botoes = [
        '7',
        '8',
        '9',
        '÷',
        '4',
        '5',
        '6',
        'x',
        '1',
        '2',
        '3',
        '-',
        '0',
        '.',
        '=',
        '+',
    ];

    return (
        <div className={styles.teclado}>
            {botoes.map((botao, index) => (
                <button
                    key={index}
                    className={styles.tecla}
                    onClick={() => Click(botao)}
                >
                    {botao}
                </button>
            ))}
            <button
                className={`${styles.tecla} ${styles.teclaC}`}
                onClick={() => Click('C')}
            >
                C
            </button>
        </div>
    );
}
