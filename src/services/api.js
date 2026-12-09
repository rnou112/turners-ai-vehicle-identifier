// Empty on Cloudflare: the Worker serves /vehicle on the same domain.
const API_HOST = import.meta.env.VITE_API_HOST ?? "";  

export default async function getVehicleData(formData) {
    const response = await fetch(`${API_HOST}/vehicle`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
}