import { useQuery } from "@tanstack/react-query"
import { searchLocations } from "../api/geocodingApi"

export const useGeocoding = (city: string) =>{
    return useQuery({
        queryKey:["location", city],
        queryFn: ()=> searchLocations(city),
        enabled: city.trim().length >= 2
    })
}