export async function load({ fetch }) {
	try {
		const response = await fetch('https://6940345d993d68afba6b54cb.mockapi.io/data');
		const data = await response.json();

		return { data };
	} catch (error) {
		console.log(error);
	}
}
