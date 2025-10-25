"use client"
import Head from 'next/head';
import React, { use, useEffect, useState, useContext } from 'react'
import Header from './_components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext';

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const CreateUser = useMutation(api.user.CreateNewUser);

const[userDetail, SetUserDetail] = useState<any>();

  const {user} = useUser();

  useEffect(()=>{
    user && CreateNewUser();
  }, [user])


  const CreateNewUser = async() => {
    // save new user if not exist 
    //so for that we need to craete a convex api endpoint
    if(user){
      const result = await CreateUser({
      email: user?.primaryEmailAddress?.emailAddress ?? ' ',
      imageurl: user?.imageUrl,
      name: user?.fullName ?? ' ' 
        });
        SetUserDetail(result);

    }
  }
    return (
      <UserDetailContext.Provider value={{userDetail, SetUserDetail}}>
      <div>
        <Header />
        {children}
      </div>
      </UserDetailContext.Provider>
    )
  }

  export default Provider;

  export const useUserDetail = ()=> {
    return useContext(UserDetailContext);
  }
