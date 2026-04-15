import { useState, useEffect, useMemo } from "react"

const App = () => {
    const [politici, setPolitici] = useState([]);
    const [search, setSearch] = useState("")

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then(res => res.json())
            .then(data => setPolitici(data))
            .catch(err => console.error(err))
    }, [])
    console.log(politici)

    const filtroPolitici = useMemo(() => {
        return politici.filter(p => {
        const nomePolitico = politici.name.toLowerCase().includes(search.toLowerCase())
        const DescrizionePolitico = politici.biography.toLowerCase().includes(search.toLowerCase())
        return nomePolitico || DescrizionePolitico;
        })
    }, [politici, search])

    return (
        <>
            <h3>lista politici</h3>

            <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}/>

            <div className="politici-section">
                {filtroPolitici.map(p => (
                    <div key={politici.id} className="politici-card">
                        <img src={politici.image} alt={politici.name} />
                        <p>{politici.name}</p>
                        <p>posizione: {politici.position}</p>
                        <p>{politicians.biography}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default App