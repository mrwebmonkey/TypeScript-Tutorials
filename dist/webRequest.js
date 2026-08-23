import axios, {} from "axios";
const fetchData = async () => {
    try {
        const response = await axios
            .get("https://api.freeapi.app/api/v1/public/randomjokes/joke/random");
        console.log("Jokes: ", response.data);
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            console.log("Axios Erros: ", error.message);
        }
    }
};
//# sourceMappingURL=webRequest.js.map