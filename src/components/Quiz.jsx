import React, { useState } from 'react'

function Quiz() {
    const questions=[
        {
            text:"Which technology is used to build the user interface in a MERN stack?",
            options:["Node.js","React.js","MongoDB","Express.js"],
            correctAnswer:"React.js"
        },
        {
            text:"Which database is commonly used in the MERN stack?",
            options:["MYSQL","MongoDB","PostgreSQL","Firebase"],
            correctAnswer:"MongoDB"
        },
        {
            text:"What does JSX stands for in React ?",
            options:["JavaScript XML", "Java Syntax", "Json XML","JavaScript Extension"],
            correctAnswer:"JavaScript XML"
        }
    ]
    const[current,setCurrent]=useState(0);
    const[select,setSelected]=useState("");
    const[isCorrect,setIscorrect]=useState(null);
    const[score,setScore]=useState(0);
    const[showResult,setShowResult]=useState(false);
    const handleAnswer=(option)=>{
        setSelected(option);
        const correct=option===questions[current].correctAnswer;
        setIscorrect(correct);
        if(correct)
            setScore(score+1);
    }
    const handleNext=()=>{
        if(current+1<questions.length){
            setCurrent(current + 1);
            setSelected("");
            setIscorrect(null);

        }else{
            setShowResult(true);
        }
    }
    if(showResult)
    {
        return(
            <div className='flex flex-col items-center justify-center min-h-screen bg-yellow-200'>
<div className='bg-white   shadow-lg rounded-2xl p-6 w-full max-w-md text-center'>
    <h2 className='text-2xl font-semibold mb-4'>Quiz Completed</h2>
    <p className='text-lg'>Your Score:<span className='font-bold'>{score}</span>/
    {questions.length}</p>
    <button onClick={()=>{setCurrent(0);
        setScore(0);
        setSelected("");
        setIscorrect(null);
        setShowResult(false);
    }} className='mt-4 bg-blue-500 text-white  px-4 py-2 rounded-lg hover:bg-blue-600 transition'>Restart Quiz</button>
</div>
            </div>
        )
    }
  return (
    <div className='flex flex-col min-h-screen bg-yellow-200 items-center justify-center p-6'>
      <div className='bg-white w-full max-w-md shadow-lg p-6 rounded-2xl text-center'>
        <h2 className='text-lg font-semibold mb-2 text-gray-500'>
            Question {current+1}of {questions.length}
        </h2>
        <h3 className='text-xl font-semibold mb-4'>{questions[current].text}</h3>
        <div className='space-y-3'>
            {questions[current].options.map((option,index)=>(<button
        key={index} onClick={()=>handleAnswer(option)} disabled={select} className={`w-full py-2 rounded-lf border transition ${select===option ? isCorrect ? "bg-green-500 text-white" :"bg-red-500 text-white":"bg-gray-100 hover:bg-gray-200"}`}>{option}</button>))}</div>
        {select && ( <p className={`mt-4 font-medium ${isCorrect?"text-green-600":"text-red-600"}`}>{isCorrect?"Correct":"Wrong Answer"}</p>)}
{select && (<button onClick={handleNext} className='mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition'>{current+1===questions.length?"Finish":"Next"}</button>)}
      </div>
    </div>
  )
}

export default Quiz
