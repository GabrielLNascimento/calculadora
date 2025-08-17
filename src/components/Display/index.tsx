import styles from './styles.module.css';

type IDisplayProps = {
    value: string;
};

const Display = ({ value }: IDisplayProps) => {
    return <div className={styles.containerDisplay}>{value}</div>;
};

export default Display;
