import Axios from "./Axios"
import Summaryapi from "../common/Summaryapi"

const fetchUserDetails = async()=>{
    try {
        const response = await Axios({
            ...Summaryapi.getLoginUserDetails
        })
        return response.data.data
    } catch (error) {
        console.log(error)
        return null
    }
}

export default fetchUserDetails