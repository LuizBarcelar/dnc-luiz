export const getApiData = async (endpoint, params) => {

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 500);

    try {
        const url = new URL(`https://react.dnc.group/files/${endpoint}`);
        if (params) {
            Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
        }

        const response = await fetch(url, {
            method: 'GET',
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {

        if (error.name === 'AbortError') {
            console.warn("API demorou demais. Carregando dados locais de arquitetura...");
        } else {
            console.error("Erro na requisição:", error);
        }
        throw error;
    }
};