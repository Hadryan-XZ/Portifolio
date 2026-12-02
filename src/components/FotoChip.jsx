// Foto de perfil dentro de uma moldura que lembra um chip (os "pinos" dourados
// são desenhados só com CSS). Props: foto (endereço da imagem) e alt (descrição).
export default function FotoChip({ foto, alt }) {
  return (
    <figure className="chip">
      <span className="chip__marca" aria-hidden="true" />
      <img className="chip__foto" src={foto} alt={alt} width="320" height="320" />
    </figure>
  );
}
