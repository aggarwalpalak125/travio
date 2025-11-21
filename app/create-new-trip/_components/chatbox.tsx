"use client"
import React, { use, useEffect, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Loader, Send } from 'lucide-react';
import axios from 'axios'
import EmptyBoxState from './EmptyBoxState';
import GroupSizeUi from './GroupSizeUi';
import BudgetUi from './BudgetUi';
import TripDurationUi from './TripDurationUi';
import FinalUi from './FinalUi';
import { on } from 'events';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUserDetail } from '@/app/provider';
import { v4 as uuidv4 } from 'uuid';


// defining message type
type Message = {
    role: string,
    content: string,
    ui?: string
}

 export type TripInfo = {
    budget: string,
    destination: string,
    duration: string,
    group_size: string,
    origin: string,
    hotels: hotel,
    itinerary: Itinerary,
}

export type hotel = {
    hotel_name: string;
    hotel_address: string;
    price_per_night: string;
    hotel_image_url: string;
    geo_coordinates:{
        latitude:number,
        longitude:number
    };
    rating: number;
    description: string;
}

type Activity={
    place_name:string;
    place_details:string;
    place_image_url:string;
    geo_coordinates:{
        latitude:number;
        longitude:number;
    };
    place_address:string;
    ticket_pricing: string;
    time_travel_each_loaction:string;
    best_time_to_visit_place:string;
};

type Itinerary = {
    day:number;
    day_plan:string;
    best_time_to_visit_day:string;
    activities:Activity[];
}
function chatbox() {
    // state to store messages. 
    const [messages, setMessages] = useState<Message[]>([]);
    // state to store user input. 
    const [userInput, setUserInput] = useState<string>();

    const [loading, setLoading] = useState<boolean>(false);

    const [isFinal, setIsFinal] = useState(false);

    const [tripDetail, setTripDetail] = useState<TripInfo>();

    const SaveTripDetail = useMutation(api.tripDetail.CreateTripDetail);
    const { userDetail, setUserDetail } = useUserDetail();

    const onSend = async () => {
        // on clicking send button we have to send user input to api route. o make an api call we will use axios
        //axios is a library to make http api calls.
        if (!userInput?.trim()) return; // if user input is empty then return
        setLoading(true);
        setUserInput('');
        const newMsg: Message = {
            role: 'user',
            content: userInput ?? ''
        }
        setMessages((prev: Message[]) => [...prev, newMsg]);

        const result = await axios.post('/api/aimodel', {
            messages: [...messages, newMsg], // sending previous messages and new message to api route
            isFinal: isFinal
        })

        console.log("trip", result.data);

        !isFinal && setMessages((prev: Message[]) => [...prev, {
            role: 'assistant',
            content: result?.data?.resp,
            ui: result?.data?.ui

        }]);

       

        if (isFinal) {
            setTripDetail(result?.data?.trip_plan);
            const tripId = uuidv4();

            await SaveTripDetail({
                tripDetail: result?.data?.trip_plan,
                tripId: tripId,
                uid: userDetail?._id
               

            });
            setIsFinal(false);
        }
        setLoading(false);
    }

    const renderGenerativeUi = (ui: string) => {
        if (ui == 'budget') {
            //Budget UI component.
            return <BudgetUi onSelectedOption={(v: string) => {
                setUserInput(v); onSend()
            }} />;
        } else if (ui == 'groupSize') {
            //Group Size UI component.
            return <GroupSizeUi onSelectedOption={(v: string) => {
                setUserInput(v); onSend()
            }} />;
        } else if (ui == 'tripDuration') {
            return <TripDurationUi onSelectedOption={(v: string) => { setUserInput(v); onSend(); }} />;
        } else if (ui == 'final') {
            return <FinalUi onViewTrip={() => console.log(tripDetail)} disable={!tripDetail} />;

        }
        return null;
    }

    useEffect(() => {
        const lastmessage = messages[messages.length - 1];
        if (lastmessage?.ui == 'final') {
            setIsFinal(true);
            setUserInput('okay, Great!')


        }
    }, [messages])

    useEffect(() => {
        if (isFinal && userInput) {
            onSend();
        }
    }, [isFinal]);

    return (
        <div className='h-[85vh] flex flex-col '>
            {messages.length == 0 && <EmptyBoxState onSelectOption={(v: string) => { setUserInput(v); onSend() }} />}
            {/* Display Messages  */}
            <section className='flex-1 overflow-y-auto p-4'>
                {messages.map((msg: Message, index) => (
                    msg.role == 'user' ?
                        <div className='flex justify-end mt-2' key={index}>
                            <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                                {msg.content}
                            </div>
                        </div> :
                        <div className='flex justify-start mt-2' key={index}>
                            <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                                {msg.content}
                                {renderGenerativeUi(msg.ui ?? '')}
                            </div>
                        </div>
                ))}
                {loading && <  div className='flex justify-start mt-2' >
                    <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                        <Loader className='animate-spin h-5 w-5' />
                    </div>
                </div>
                }


            </section>

            {/* User Input  */}
            <section>
                <div className='border-4 rounded-2xl  p-4 relative h-50'>
                    <div>
                        <Textarea placeholder=' Start Typing here... ' className=' w-full h-10 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' onChange={(event) => setUserInput(event.target.value)} value={userInput} />
                        <Button size={'icon'} className='absolute bottom-6 right-6 hover:bg-white hover:text-black cursor-pointer hover:border-black border-2  rounded-5xl  ' onClick={() => onSend()}>
                            <Send className='h-4 w-4' />


                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default chatbox


