/** Escreve um bloco de dados estruturados (JSON-LD) no HTML gerado no servidor. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" escapado para o JSON não fechar a tag <script> por acidente
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
