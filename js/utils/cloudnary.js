export async function uploadVideoParaCloudinary(arquivo) {
    const cloudName = 'vcancsit'; 
    const uploadPreset = 'video-interpretacao'; 
    
    const url = `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`;

    const formData = new FormData();
    formData.append('file', arquivo);
    formData.append('upload_preset', uploadPreset);

    try {
        const response = await fetch(url, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const data = await response.json();
            return `https://player.cloudinary.com/embed/?cloud_name=${cloudName}&public_id=${data.public_id}`;
        } else {
            console.error("Erro da API do Cloudinary:", response.status);
            return false;
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
        return false;
    }
}