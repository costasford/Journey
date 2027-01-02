import { useParams } from 'react-router-dom';
import Recording from '../../components/Recording/Recording';
import { api } from "../../utils/apiWrapper";
import {useState} from 'react';
import { Link } from 'react-router-dom';

export default function Graph({behaviors, onRecordAdded}){

    const [error, setError] = useState('');
    const { id } = useParams();

    async function handleAddRecord(record){
        try{
            await api.createRecording(record, id);
            await onRecordAdded();
        }catch(err){
            setError(err.message)
        }
    }

    return (
        <>
            <h1>Record Data</h1>
            <Link to={{ pathname: `/dashboard/behavior/${id}/records` }}>
              <button>
                Show Recordings
              </button>
            </Link>
            <ul>
                {Object.values(behaviors)
                .filter((list) => list._id === id)
                .map((list, index) => {
                    return (
                        <>
                            <h1 key={index}>{list.behaviorName}</h1>  
                            <h1>{list.recording}</h1>
                            <h1>{list.startDate}</h1>
                            <h1>{list.goalDate}</h1> 
                        </>
                    )
                })}
            </ul>
            <Recording id={id} handleAddRecord={handleAddRecord}/>
        </>
    )
}