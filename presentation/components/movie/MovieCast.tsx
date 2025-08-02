import { Cast } from '@/infraestructure/interfaces/cast.interface';
import React from 'react';
import { Text, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { ActorCard } from '../Cast/ActorCard';


interface Props {
    cast: Cast[];
}

const MovieCast = ({ cast }: Props) => {
    return (
        <View className='mt-7 mb-40'>
            <Text className='font-bold text-2xl px-5' >Actores</Text>
            <FlatList
                horizontal
                data={cast}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, i) => `${item.id}-${i}`}
                renderItem={({ item }) => (
                    <ActorCard actor={item}></ActorCard>
                )}

            ></FlatList>
        </View>
    )
}

export default MovieCast