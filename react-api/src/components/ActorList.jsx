import { useState, useEffect } from "react";
import ActorCard from "./ActorCard";


export default function ActorList() {
    const [actors, setActors] = useState([]);

    function fetchActors() {
        axios.get("https://lanciweb.github.io/demo/api/actresses/")
            .then((res) => setActors(res))
            .catch(error => console.log(error)
            )
    }
    

    useEffect(() => {
        fetchActors()
    }, 
        [])

    return (
        <div>
            <h1>Attrici</h1>
            <div>
                {characters.map((actor) => (
                    < ActorCard
                        key={actor.id}
                        actor={actor}
                    />
                ))}
            </div>
        </div>
    );
}