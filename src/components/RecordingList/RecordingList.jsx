import { useParams } from 'react-router-dom';

export default function RecordingList({getRecords}){

    const { id } = useParams();

    console.log(getRecords)
    return (
        <ul>
            {Object.values(getRecords)
                // the API doesn't store which behavior a recording belongs to yet, so those all show
                .filter((item) => !item.behavior || item.behavior === id)
                .map((item, key) =>{
                    return (
                        <>
                            <h1 key={key}>
                                {item.occurrences} : time is {item.time} seconds
                            </h1>
                        </>
                    )
                })}
        </ul>
    )    
}