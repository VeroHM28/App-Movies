import { nowPlayingAction } from "@/core/actions/movies/now-playing.action";
import { popularMoviesAction } from "@/core/actions/movies/popular.action";
import { topRateMoviesAction } from "@/core/actions/movies/topRate.action";
import { upComingMoviesAction } from "@/core/actions/movies/upcoming-action";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const useMovies = () => {
    const nowPlayingQuery = useQuery({
        queryKey: ['movies', 'nowPlaying'],
        queryFn: nowPlayingAction,
        staleTime: 1000 * 60 * 60 * 24, // 24hr
    });

    const popularQuery = useQuery({
        queryKey: ['movies', 'popular'],
        queryFn: popularMoviesAction,
        staleTime: 1000 * 60 * 60 * 24, // 24hr
    });

    const topRateQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['movies', 'top_rated'],
        queryFn: ({ pageParam }) => {
            return topRateMoviesAction({ page: pageParam })
        },
        staleTime: 1000 * 60 * 60 * 24, // 24hr
        getNextPageParam: (lastPage, pages) => pages.length + 1,
    });

    const upCominngrQuery = useQuery({
        queryKey: ['movies', 'upcoming'],
        queryFn: upComingMoviesAction,
        staleTime: 1000 * 60 * 60 * 24, // 24hr
    })



    return {
        nowPlayingQuery,
        popularQuery,
        topRateQuery,
        upCominngrQuery
    }

}