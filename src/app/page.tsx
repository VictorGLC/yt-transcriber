import Input from '../components/Input'
import Container from '../components/Container'

export default function Home() {
  return (
    <div className="flex min-h-screen justify-center bg-zinc-900 font-sans p-6 text-zinc-100">
      <main className="w-full max-w-3xl">
        {/* Seção de Entrada */}
        <Input />

        {/* Container de Resultado */}
        <Container />

      </main>
    </div>
  );
}