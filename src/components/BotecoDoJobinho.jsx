// Destaque do programa da manhã. No ar das 7h às 11h de Brasília (painel BR Logic)
// = 5h às 9h de Boston no horário de inverno dos EUA.
export default function BotecoDoJobinho() {
  return (
    <section className="max-w-4xl mx-auto px-4 pt-16">
      <div className="bg-gradient-to-br from-radio-greenDeep/60 via-radio-card to-radio-card border border-radio-yellow/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <img
          src="/programas/boteco-do-jobinho.webp"
          alt="Logo do programa Boteco do Jobinho"
          width="720"
          height="720"
          loading="lazy"
          className="w-56 md:w-72 h-auto shrink-0"
        />
        <div className="text-center md:text-left">
          <p className="text-radio-yellow text-xs font-bold tracking-[0.3em] mb-2">PROGRAMA NOVO</p>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-white tracking-wide mb-3">
            BOTECO DO <span className="brasil-text">JOBINHO</span>
          </h3>
          <p className="text-gray-300 mb-4">
            Puxa a cadeira que a moda vai começar! Modão e sertanejo todo dia, com notícias do Brasil
            de segunda a sexta.
          </p>
          <p className="text-white font-semibold">Todo dia, das 5h às 9h (Boston)</p>
          <p className="text-gray-400 text-sm">Uma parceria Fala Brasil</p>
        </div>
      </div>
    </section>
  )
}
