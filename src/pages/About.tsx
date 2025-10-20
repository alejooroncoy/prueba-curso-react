console.log('About')

const About = () => {
  return (
    <main className="max-w-2xl mx-auto p-8 mt-10 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Acerca de este proyecto</h1>
      <p className="text-gray-700 dark:text-gray-200 mb-4">
        Esta aplicación muestra información sobre el usuario de Github <b>richard-osorio-rios</b>, incluyendo sus datos públicos y una lista de sus repositorios públicos.
      </p>
      <p className="text-gray-700 dark:text-gray-200 mb-4">
        La aplicación está construida con React y utiliza hooks personalizados para consumir la API pública de Github.
      </p>
      <ul className="list-disc pl-6 text-gray-700 dark:text-gray-200 mb-4">
        <li>React con TypeScript</li>
        <li>Consumo de API REST</li>
        <li>Rutas utilizando React Router</li>
        <li>Diseño responsivo y soporte para modo claro/oscuro</li>
      </ul>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        Proyecto realizado por Richard Osorio Ríos, 2024.
      </p>
    </main>
  )
}

export default About
