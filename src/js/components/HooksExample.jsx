import { useEffect, useState } from "react";

const Home = () => {
	const [name, setName] = useState("hori")
	const [age, setAge] = useState(25)

	useEffect(() => {
		console.log("Renderizado")

		if (name === "") {
			console.log("Adios")
		}

	}, [name, age])

	// Siempre se ejecuta 1 vez
	// Se vuelve a ejecutar cuando los valores dentro del corchete cambien. 


	return (
		<div className="text-center">
			<h1>{name}</h1>
			<button className="" id="" onClick={() => setName("")} >Cambiar a pablo</button>
		</div>
	);
};

export default Home;