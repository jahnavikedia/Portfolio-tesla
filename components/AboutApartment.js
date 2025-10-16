export default function AboutApartment(){
  return (
    <section id="about" className="mx-auto max-w-6xl px-6">
      <h2 className="mb-6 text-3xl font-bold">Apartment 4A — About Me</h2>
      <div className="card">
        <p className="text-white/80">
          I build fault-tolerant microservices and real-time systems that stay upright when things go sideways.
          I enjoy turning complex requirements into clean architectures and measurable impact.
        </p>
        <ul className="mt-4 list-disc pl-5 text-white/80">
          <li>Teaching Assistant at SJSU — mentored 70+ students</li>
          <li>99.9% uptime microservices for high-throughput claims</li>
          <li>CI/CD that sped up deployment velocity by 25%</li>
        </ul>
      </div>
    </section>
  )
}
