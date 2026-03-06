import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import { GiGymBag } from "react-icons/gi";
import { fetchData, exerciseOptions, youtubeExerciseOptions } from "../utils/fetchData";
import { ExerciseCard, ExerciseVideos } from "../components";
import AOS from 'aos'; 
import 'aos/dist/aos.css'; 

const ExerciseDetail = () => {
  const { id } = useParams();
  const [exercises, setExercises] = useState({});
  const [youtubeVideo, setYoutubeVideo] = useState([]);
  const [targetMuscle, setTargetMuscle] = useState([]);
  const [equipmentExercise, setEquipmentExercise] = useState([]);

  useEffect(() => {
    AOS.init({ 
      duration: 1000, 
      easing: 'ease-in-out', 
      once: true 
    });
  }, []);

  useEffect(() => {
    const fetchAllData = async () => {
      const exerciseDbUrl = 'https://exercisedb.p.rapidapi.com';
      const youtubeSearchUrl = 'https://youtube-search-and-download.p.rapidapi.com';

      // 1. Fetch main exercise details
      const detailData = await fetchData(`${exerciseDbUrl}/exercises/exercise/${id}`, exerciseOptions);
      
      // Safety Check: Ensure we have data before calling other APIs
      if (detailData && detailData.name) {
        setExercises(detailData);

        // 2. Fetch supplemental data (using optional chaining and fallbacks)
        const videoData = await fetchData(`${youtubeSearchUrl}/search?query=${detailData.name} exercise`, youtubeExerciseOptions);
        setYoutubeVideo(videoData?.contents || []);

        const targetData = await fetchData(`${exerciseDbUrl}/exercises/target/${detailData.target}`, exerciseOptions);
        setTargetMuscle(Array.isArray(targetData) ? targetData : []);

        const equipData = await fetchData(`${exerciseDbUrl}/exercises/equipment/${detailData.equipment}`, exerciseOptions);
        setEquipmentExercise(Array.isArray(equipData) ? equipData : []);
      } else {
        console.error("API Error: Main exercise data not found or rate limit hit.");
      }
    };

    fetchAllData();
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [id]);

  // Loading state based on whether the object has data
  if (!exercises.name) {
    return (
      <div className='flex justify-center items-center w-full h-screen bg-gray-900'>
        <h1 className='text-4xl text-white animate-pulse'>Loading Details...</h1>
      </div>
    );
  }

  return (
    <section className='bg-gray-900 text-white min-h-screen'>
      <div className="px-7 sm:px-14 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Main Image */}
          <div className="bg-white rounded-xl overflow-hidden shadow-2xl" data-aos="fade-right">
            <img src={exercises.gifUrl} className='w-full' alt={exercises.name} loading='lazy' />
          </div>
          
          {/* Text Content */}
          <div className="flex flex-col gap-6 justify-center" data-aos="fade-left">
            <h2 className='font-bold text-3xl md:text-5xl capitalize text-orange-500'>{exercises.name}</h2>
            <p className='capitalize text-lg text-gray-400 leading-relaxed'>
              Focusing on your {exercises.target}? {exercises.name} is a top-tier choice. 
              Using {exercises.equipment} correctly will maximize your gains and boost your energy levels.
            </p>
            
            <div className='flex flex-col gap-4'>
              {[
                { text: exercises.bodyPart, label: "Body Part" },
                { text: exercises.target, label: "Target" },
                { text: exercises.equipment, label: "Equipment" }
              ].map((item, index) => (
                <div key={index} className='flex items-center gap-4'>
                  <div className='rounded-full bg-gray-800 p-4 text-orange-500 text-3xl shadow-md'>
                    <GiGymBag />
                  </div>
                  <div>
                    <p className='text-xs text-gray-500 uppercase tracking-widest'>{item.label}</p>
                    <span className='capitalize text-xl font-semibold'>{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Sections */}
      <div className="mt-10 px-7 sm:px-14">
        <div data-aos="fade-up">
           <ExerciseVideos youtubeVideo={youtubeVideo} name={exercises.name}/>
        </div>
        
        <div data-aos="fade-up" className="mt-20">
           <h3 className="text-3xl font-bold mb-10 border-l-4 border-orange-500 pl-4">Target Muscle Exercises</h3>
           <ExerciseCard exercises={targetMuscle} />
        </div>
        
        <div data-aos="fade-up" className="mt-20 pb-20">
           <h3 className="text-3xl font-bold mb-10 border-l-4 border-orange-500 pl-4">Equipment Based Exercises</h3>
           <ExerciseCard exercises={equipmentExercise} />
        </div>
      </div>
    </section>
  );
}

export default ExerciseDetail;