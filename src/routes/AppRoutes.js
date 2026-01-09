import React from 'react'
import { Route, Routes } from 'react-router-dom'
import {MoviesPage, MovieDetailPage, PageNotFound, SearchPage} from '../pages'

const AppRoutes = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<MoviesPage key="now_playing" apiPath={"movie/now_playing"} title="Now Playing | FilmFiesta"/>} />
        <Route path='/movies/popular' element={<MoviesPage key="popular" apiPath={"movie/popular"} title="Popular | FilmFiesta" />}/>
        <Route path='/movies/top-rated' element={<MoviesPage key="top_rated" apiPath={"movie/top_rated"} title="Top-Rated | FilmFiesta" />}/>
        <Route path='/movies/upcoming' element={<MoviesPage key="upcoming" apiPath={"movie/upcoming"} title="Upcoming | FilmFiesta" />}/>
        <Route path='/movies/search' element={<SearchPage key="search" apiPath='search/movie'/>}/>
        <Route path='/movies/:id' element={<MovieDetailPage key="detail" apiPath='movie/'/>}/>
        <Route path='*' element={<PageNotFound />}/>
    </Routes>
    </>
  )
}

export default AppRoutes