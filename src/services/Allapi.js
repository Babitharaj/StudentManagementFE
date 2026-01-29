import axiosConfig from "./AxiosConfig"
import { baseUrl } from "./BaseURL"

export const getDataApi = async()=>{
  return await axiosConfig("get",`${baseUrl}/studentDetails`,"")
}

export const addDataApi= async(reqBody)=>{
return await axiosConfig("post",`${baseUrl}/studentDetails`,reqBody)
}

export const deleteDataApi = async(id)=>{
return await axiosConfig("delete",`${baseUrl}/studentDetails/${id}`,{})
}

export const editDataApi = async(id,reqBody)=>{
return await axiosConfig("put",`${baseUrl}/studentDetails/${id}`,reqBody)
}