"use client"
import React, { useState } from 'react';

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setgenerated] = useState(false);

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({ url, shorturl });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        seturl("");
        setshorturl("");
        console.log(result);
        alert(result.message);
        setgenerated(true);
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className='mx-auto max-w-lg bg-purple-300 my-16 p-8 rounded-lg flex flex-col gap-6'>
      <h1 className='font-bold text-2xl mx-auto'>Generate Your short URL</h1>
      <div className='flex flex-col gap-4'>
        <input
          className='p-4 focus:outline-purple-600 bg-gray-100 rounded-2xl'
          type="text"
          value={url}
          placeholder='Enter your URL'
          onChange={(e) => seturl(e.target.value)}
        />
        <input
          className='focus:outline-purple-600 p-4 bg-gray-100 rounded-2xl'
          type="text"
          value={shorturl}
          placeholder='Enter your Preferred short URL text'
          onChange={(e) => setshorturl(e.target.value)}
        />
        <button
          className='bg-purple-600 text-white font-bold rounded-2xl w-[10vw] h-[30px] m-auto'
          onClick={generate}
        >
          Generate
        </button>
      </div>
      {generated && <p className='text-center text-green-700'>Short URL generated: {shorturl}</p>}
    </div>
  );
};

export default Shorten;
