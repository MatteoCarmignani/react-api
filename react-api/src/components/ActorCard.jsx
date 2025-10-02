export default function ActorCard(props) {

    const { actor } = props;

    return (
        <div>
            <div>
                <img src={actor.image} alt={actor.name} />
            </div>
            <div>
                <p>{actor.name}</p>
            </div>
        </div>
    )
}