import { useState } from 'react'
import './Accordion.css'

function Accordion() {
    const items = [
        { id: 'content-1', title: 'Cabecera 1', body: 'Lorem ipsum dolor sit amet' },
        { id: 'content-2', title: 'Cabecera 2', body: 'Lorem ipsum dolor sit amet' },
        { id: 'content-3', title: 'Cabecera 3', body: 'Lorem ipsum dolor sit amet' }
    ]

    const [openIndex, setOpenIndex] = useState(null)

    const toggle = (index) => {
        setOpenIndex(prev => (prev === index ? null : index))
    }

    return (
        <div className="accordion">
            <ul className="accordion-controls" aria-label='Accordeon con explicaciones de playwright'>
                {items.map((item, i) => {
                    const isOpen = openIndex === i
                    const btnId = `accordion-controls-${i+1}`
                    return (
                        <li key={item.id}>
                            <h3>
                                <button onClick={() => toggle(i)} aria-expanded={isOpen} aria-controls={item.id} id={btnId}>
                                    {item.title}
                                </button>
                            </h3>
                            <div id={item.id} role='region' aria-labelledby={btnId} aria-hidden={!isOpen}>
                                <p>{item.body}</p>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
export default Accordion