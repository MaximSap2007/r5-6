import { useState } from 'react';

// Смертельне сповіщення (Mortal Coil)
type MortalCoilProps =
    {
        name: string; // Хоча не використовується, це нагадування про ім'я, яке буде поховане
    }

const NameForm = () => {
    // Тримаємо ім'я у темряві (The name held in the dark)
    const [GrimName, setGrimName] = useState<string>("");

    return(
        <div style={{
            display: 'flex',
            flexDirection: 'column', // Змінено для кращого вигляду
            alignItems: 'flex-start', // Вирівнювання ліворуч, як на старому пергаменті
            gap: 12, // Більше простору для похмурості
            backgroundColor: 'black', // Фон темряви
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid #333', // Тонкий, як павутина, кордон
            fontFamily: 'monospace, "Times New Roman", serif', // Похмурий шрифт
        }}>
            <input
                type="text"
                value={GrimName}
                onChange={(e) => setGrimName(e.target.value)}
                placeholder="Напишіть своє горе..." // Зміна placeholder
                style={{
                    backgroundColor: '#111', // Дуже темний вхід
                    color: 'white', // Примарний текст
                    border: '1px solid #555',
                    padding: '10px',
                    fontSize: '18px',
                    fontFamily: 'monospace',
                    outline: 'none',
                    width: '250px',
                }}
            />
            <h1 style={{
                color: 'white', // Біле, як шкіра
                margin: 0,
                textShadow: '0 0 5px rgba(255, 255, 255, 0.2)', // Легкий примарний ефект
                fontSize: '24px',
            }}>
                Вітаю, Нещасний {GrimName || "Мандрівник"}
            </h1>
        </div>
    )
}

export default NameForm; // Перейменовано