import axios, {type AxiosResponse } from "axios"

interface Jokes {
    data: {
        categories: [],
        content: string,
        id: number
    },
    message: string,
    statusCode: number,
    success: boolean
}

const fetchData = async () => {
    try {
        const response: AxiosResponse<Jokes> = await axios
        .get(
            "https://api.freeapi.app/api/v1/public/randomjokes/joke/random"
        );
        console.log("Jokes: ", response.data)
    } catch (error) {
        if(axios.isAxiosError(error)) {
            console.log("Axios Erros: ", error.message)
        }
    }
}