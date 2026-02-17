interface BookProps {
    title: string;
    auteur: string;
}
export const BookCard = (props: BookProps) => { 
    return (
        <div>
            <h3>{props.title}</h3>
            <p>{props.auteur}</p>
        </div>
    );
};
