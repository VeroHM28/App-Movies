import { Movie } from '@/infraestructure/interfaces/movie.interface';
import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import MoviePoster from './MoviePoster';

interface Props {
    title?: String;
    movies: Movie[];
    className?: String;

    loadNextPage?: () => void;
}

const MovieHorizontalList = ({ title, movies, className, loadNextPage }: Props) => {
    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 200);
    }, [movies])

    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (isLoading.current) return;
        const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;

        const isEndReached = (contentOffset.x + layoutMeasurement.width + 600) >= contentSize.width;

        if (!isEndReached) return;

        isLoading.current = true;

        //TODO
        //console.log("Cargar siguiente películas");

        loadNextPage && loadNextPage();

    };
    return (
        <View className={`${className}`}>
            {title && <Text className='text-3xl font-bold px-4 mb-2 text-zinc-600 text-balance'>{title}</Text>}

            <FlatList
                horizontal
                data={movies}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, i) => `${item.id}-${i}`}
                renderItem={({ item }) => (
                    <MoviePoster id={item.id} poster={item.poster} smallPoster></MoviePoster>
                )}
                onScroll={onScroll}>

            </FlatList>
        </View>
    )
}

export default MovieHorizontalList