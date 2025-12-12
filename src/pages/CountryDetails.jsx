import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'

const CountryDetails = () => {
  const [countryData, setCountryData] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const { name } = useParams()

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setCountryData(data[0])
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [name])

  if (isLoading) return <Loading />

  return (
    <div className='p-8 '>
      <h2 className='text-3xl font-bold mb-4'>{countryData.name?.common}</h2>
       <div className="flex justify-center mb-6">
        <img
          src={countryData.flags?.svg}
          alt={countryData.name?.common}
          className="w-70 h-40 object-contain rounded-lg shadow-md"
        />
      </div>
      <p><b>Capital:</b> {countryData.capital?.[0]}</p>
      <p><b>Region:</b> {countryData.region}</p>
      <p><b>Population:</b> {countryData.population}</p>
    </div>
  )
}

export default CountryDetails
