import MainSliderShow from '@/presentation/components/movies/MainSliderShow';
import MovieHorizontalList from '@/presentation/components/movies/MovieHorizontalList';
import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {

    const { nowPlayingQuery, popularQuery, topRateQuery, upCominngrQuery } = useMovies();

    const safeArea = useSafeAreaInsets();

    if (nowPlayingQuery.isLoading) {

        return (
            <View className='justify-center items-center flex-1' >
                <ActivityIndicator color="purple" size={40}></ActivityIndicator>
            </View>
        );
    }

    return (
        <ScrollView>
            <View className='mt-2 pb-10' style={{ paddingTop: safeArea.top }}>
                <Text className='text-3xl font-bold px-4 mb-2'>Películas</Text>
                {/*  Carrusel con imagenes */}
                <MainSliderShow movies={nowPlayingQuery.data ?? []}></MainSliderShow>
                {/*  Peliculas populares */}
                <MovieHorizontalList
                    title="Películas populares"
                    movies={popularQuery.data ?? []}
                    className="mb-5" />
                {/*  Top Rate */}
                <MovieHorizontalList
                    title="Mejor Calificadas"
                    movies={topRateQuery.data?.pages.flat() ?? []}
                    className="mb-5"
                    loadNextPage={topRateQuery.fetchNextPage} />
                {/*  Upcoming*/}
                <MovieHorizontalList
                    title="Proximamente"
                    movies={upCominngrQuery.data ?? []}
                    className="mb-5" />
                {/* <Text> {JSON.stringify(nowPlayingQuery.data)}</Text> */}
            </View>
        </ScrollView>

    );
}

export default HomeScreen