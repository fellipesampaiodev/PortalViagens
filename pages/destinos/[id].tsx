import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import { destinos } from '../../data/destinos'

export default function DestinoDetalhe() {
  const router = useRouter()
  const { id } = router.query
  const destino = destinos.find(dest => dest.id === id)

  if (!destino) return <Layout><p>Destino não encontrado.</p></Layout>

  return (
    <Layout>
      <h2>{destino.nome}</h2>
      <img src={destino.imagem} alt={destino.nome} />
      <p>{destino.descricao}</p>
    </Layout>
  )
}
