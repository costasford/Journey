import './Behaviors.css';
import BehaviorForm from '../../components/BehaviorForm/BehaviorForm';
import { useState } from 'react';
import { api } from '../../utils/apiWrapper';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({onBehaviorAdded}){

    const navigate = useNavigate();
    
    const [error, setError] = useState('');

    async function handleAddBehavior (behavior){
        try{
            await api.createBehavior(behavior);
            await onBehaviorAdded();
            navigate('/dashboard')
        }catch(err){
            setError(err.message)
        }
    }

    return (
        <>
            <BehaviorForm handleAddBehavior={handleAddBehavior}/>
        </>
    )
}