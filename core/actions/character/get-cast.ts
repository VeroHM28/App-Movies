import { movieApi } from '@/core/api/movie-api';
import { MovieDBCast } from '@/infraestructure/interfaces/moviedb-credit.response';
import { CastMapper } from '@/infraestructure/mappers/cast.mapper';

export const getMovieCastAction = async (id: number | string) => {
    try {
        const { data } = await movieApi.get<MovieDBCast>(`/${id}/credits`);
        console.log('Actores - HTTP cargada');
        return data.cast.map(
            CastMapper.fromMovieDBCastToEntity
        )

    } catch (error) {
        console.log(error);
        throw 'Cannot load now playing movies';
    }
}