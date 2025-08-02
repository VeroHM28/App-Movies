import MovieCast from '@/presentation/components/movie/MovieCast';
import MovieDescription from '@/presentation/components/movie/MovieDescription';
import MovieHeader from '@/presentation/components/movie/MovieHeader';
import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';



const MovieScreen = () => {

    const { id } = useLocalSearchParams();

    const { movieQuery, castQuery } = useMovie(+id);

    if (movieQuery.isLoading || !movieQuery.data) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'> Espere por favor</Text>
                <ActivityIndicator color="purple"></ActivityIndicator>
            </View>
        )
    }

    return (

        <ScrollView>
            {/* <Text>{movieQuery.data.title}</Text> */}
            <MovieHeader
                originalTitle={movieQuery.data.originalTitle}
                poster={movieQuery.data.poster}
                title={movieQuery.data.title}
            ></MovieHeader>

            <MovieDescription movie={movieQuery.data}></MovieDescription>
            <MovieCast cast={castQuery.data ?? []}></MovieCast>
        </ScrollView>
    )
}

export default MovieScreen