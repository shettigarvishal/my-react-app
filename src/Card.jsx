import profile from './assets/Photo.jpeg'

function Card() {
  return (
    <div className="card">
      <img className="card-image" src={profile} alt="Not Loading"></img>
      <h2 className="card-title">Vishal L Shettigar</h2>
      <p className="card-paragraph">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
        soluta hic dolorum ex mollitia eos quibusdam? Odit numquam sit amet
        molestiae nihil ducimus aspernatur alias optio? Incidunt sequi voluptas
        eligendi!
      </p>
    </div>
  );
}
export default Card;
