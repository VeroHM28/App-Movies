import { CompleteMovie } from '@/infraestructure/interfaces/movie.interface';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { Formatter } from '../../../config/helpers/formatter';

interface Props {
    movie: CompleteMovie
}

const MovieDescription = ({ movie }: Props) => {
    return (
        <View className='mx-5'>
            <View className='flex flex-row'>
                <Text>  <Ionicons name='star' size={15} color="gold"></Ionicons> {movie.rating}</Text>

            </View>
            <Text className='text-stone-600'>{movie.genres.join(',')}</Text>
            <Text className='font-bold mt-5'>Sinopsis</Text>
            <Text className='font-normal mt-2 text-justify text-gray-500'>{movie.description}</Text>
            <Text className='font-bold mt-2'>{`${Formatter.currency(movie.budget)} MXN`}</Text>
        </View>


    )
}

export default MovieDescription