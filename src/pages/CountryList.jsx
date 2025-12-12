import React, { useEffect, useState } from 'react'
import Loading from '../components/Loading'
import { Link } from 'react-router-dom'

const CountryList = () => {
  const [countryDatas, setCountryDatas] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setCountryDatas(data)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  if (isLoading) return <Loading />

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Countries</h1>
      <div className="card-container grid grid-cols-4 gap-6">
        {countryDatas.map((country) => (
          <Link to={`/country/${country.name.common}`} 
            className="p-4 border shadow-md rounded-lg block hover:shadow-lg transition"
          >
            <img
              className="w-full h-32 object-contain"
              src={country.flags.png}
              alt={country.name.common}
            />
            <h2 className="mt-2 text-center font-medium">{country.name.common}</h2>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CountryList
