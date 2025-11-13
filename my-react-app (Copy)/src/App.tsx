import { useState } from 'react'
import './App.css' // Припустимо, що у CSS ми зробимо body чорним, а текст білим
// Імпортуємо перейменовані компоненти
import GrimReaperCounter from "./TaskOne/ProductCounter";
import CryptKeeper from "./NameForm/Name_Form"; // Імпортуємо перейменований компонент

function App() {

    // Цей state більше не використовується, але залишимо для повноти
    const [count, setCount] = useState(0)

    return (
        // Головний контейнер у стилі маєтку Аддамс
        <div style={{
            backgroundColor: 'black',
            minHeight: '100vh',
            padding: '40px',
            color: 'white',
            fontFamily: '"Courier New", monospace',
        }}>
            <h1 style={{ color: 'white', borderBottom: '1px solid #444', paddingBottom: '10px' }}>
                🕸️ Ласкаво просимо до Невдаймос (Nevermore)
            </h1>
            {/* Лічильник жаху */}
            <GrimReaperCounter
                name="Свічки для окультного ритуалу"
                amount={13} // Початкова кількість тепер 13
            />
            {/* Форма для імені відвідувача */}
            <CryptKeeper/>

        </div>
    )
}

export default App