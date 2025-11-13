import { useState } from 'react'

// Атрибути для об'єкта, що підлягає підрахунку
type SoulProps = {
    name: string; // Назва того, що підраховуємо
    amount: number; // Початкова кількість скорботи
}

const ProductCounter = ({ name, amount }: SoulProps) => {
    // Поточна кількість душ
    const [GrimCount, setCount] = useState<number>(amount)

    // Додати одну тінь
    const addShadow = () => setCount((c) => c + 1)
    // Видалити одну тінь
    const removeShadow = () => setCount((c) => Math.max(0, c - 1)) // Щоб кількість не була меншою за 0 (інакше це надто весело)

    // Стиль кнопки-надгробка
    const tombstoneButtonStyle: React.CSSProperties = {
        backgroundColor: 'black',
        color: 'white',
        border: '1px solid #777', // Іржавий кордон
        padding: '10px 15px',
        fontSize: '20px',
        cursor: 'pointer',
        fontFamily: '"Courier New", monospace',
        transition: 'background-color 0.1s',
    };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            color: 'white',
            backgroundColor: '#111', // Трохи темніший фон
            padding: '15px',
            borderRadius: '4px',
            border: '2px dashed #444', // Рваний, як старий папір
            fontFamily: '"Times New Roman", serif',
            margin: '10px 0',
        }}>
            <h1 style={{ color: '#aaa', margin: 0, fontSize: '22px' }}>{name}</h1>
            <button
                onClick={addShadow}
                style={tombstoneButtonStyle}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'} // Ефект наведення
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'black'}
            >
                ➕
            </button>
            <button
                onClick={removeShadow}
                style={tombstoneButtonStyle}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'black'}
            >
                ➖
            </button>
            <h1 style={{ color: 'red', margin: 0, fontSize: '28px', marginLeft: '10px' }}>
                {GrimCount}
            </h1>
        </div>
    )
}

export default ProductCounter; // Перейменовано