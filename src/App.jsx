// // // // // // import axios from "axios";
// // // // // // import { useState, useEffect } from "react";

// // // // // // const style = {
// // // // // //     display: "grid",
// // // // // //     gridTemplateColumns: "repeat(auto-fill, minmax(225px, 1fr))",
// // // // // //     gap: "1rem",
// // // // // // };

// // // // // // export function App() {
// // // // // //     const [movies, setMovies] = useState([]);
// // // // // //     const [title, setTitle] = useState("");

// // // // // //     const filteredMovies = movies.filter((movie) =>
// // // // // //         movie.title?.toLowerCase().includes(title.trim().toLowerCase())
// // // // // //     );

// // // // // //     const getMovies = async () => {
// // // // // //         try {
// // // // // //             const apiKey = import.meta.env.VITE_TMOB_API_KEY;

// // // // // //             if (!apiKey) {
// // // // // //                 throw new Error("Missing VITE_TMOB_API_KEY environment variable");
// // // // // //             }

// // // // // //             const res = await axios.get("https://api.themoviedb.org/3/discover/movie",
// // // // // //                 { params: { api_key: apiKey } }
// // // // // //             );

// // // // // //             setMovies(res.data.results || []);
// // // // // //         } catch (err) {
// // // // // //             console.error(err);
// // // // // //         }
// // // // // //     };

// // // // // //     useEffect(() => {
// // // // // //         getMovies();
// // // // // //     }, []);

// // // // // //     return (
// // // // // //         <section className="bg2">
// // // // // //             <div className="fxc">
// // // // // //                 <h3>Movies App</h3>

// // // // // //                 <input
// // // // // //                     type="text"
// // // // // //                     name="title"
// // // // // //                     value={title}
// // // // // //                     onChange={(e) => setTitle(e.target.value)}
// // // // // //                     placeholder="search title..."
// // // // // //                 />

// // // // // //                 <button>Logout</button>
// // // // // //             </div>

// // // // // //             <main className="p1" style={style}>
// // // // // //                 {filteredMovies.map((data) =>
// // // // // //                     data.poster_path ? (
// // // // // //                         <div key={data.id}>
// // // // // //                             <img
// // // // // //                                 src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
// // // // // //                                 alt={data.title || "Movie poster"}
// // // // // //                                 style={{ width: "100%" }}
// // // // // //                             />
// // // // // //                         </div>
// // // // // //                     ) : null
// // // // // //                 )}
// // // // // //             </main>
// // // // // //         </section>
// // // // // //     );
// // // // // // }

// // // // // import { createClient } from "@supabase/supabase-js";
// // // // // const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// // // // // const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// // // // // export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// // // // // import { create } from "zustand";
// // // // // import {toast} from "react-toastify";
// // // // // import { supabase } from "./supabaseClient";

// // // // // import { useEffect } from "react";
// // // // import { useEffect } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { useStudentStore } from "./useStudentStore";
// // // // export default function StudentsApp() {
// // // //     const navigate = useNavigate();
// // // //     const { students, getRecords, deleteRecord } = useStudentStore();
// // // //     useEffect(() => {
// // // //         getRecords();
// // // //     }, [getRecords]);
// // // //     function logout() {
// // // //         navigate("/logout");
// // // //     }
// // // //     function addRecord() {
// // // //         navigate("/add");
// // // //     }
// // // //     function updatePassword(id) {
// // // //         navigate('/update/${id}');
// // // //     }

// // // //     return (
// // // //         <div className = "hf bg20">
// // // //             <nav className = "bg50 fxc jsb p3">
// // // //                 <div>LOGO</div>
// // // //                 <button onClick = {logout}>Logout</button>
// // // //             </nav>
// // // //             <div className = "p2" style = {{ width: "600px" }}>
// // // //                 {students.length === 0 ? (
// // // //                     <p>No student records found.</p>
// // // //                 ) : 
// // // //                     <div className = "mt2 p2 bg70" style = {{ width: "650px" }}>
// // // //                         <div className = "fxc jsb">
                            
// // // //                 }
// // // //             </div>
// // // //         </div>
// // // //     )
// // // import { useEffect } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { useStudentStore } from "./useStudentStore";
// // // export default function StudentsApp() {
// // //     const navigate = useNavigate();
// // //     const { students, getRecords, deleteRecord } = useStudentStore();
// // //     useEffect(() => {
// // //         getRecords();
// // //     }, [getRecords]);
// // //     function logout() {
// // //         navigate("/logout");
// // //     }
// // //     function addRecord() {
// // //         navigate("/add");
// // //     }
// // //     function updatePassword(id) {
// // //         navigate('/update/${id}');
// // //     }

// // //     return (
// // //         <div className = "hf bg20">
// // //             <nav className = "bg50 fxc jsb p3">
// // //                 <div>LOGO</div>
// // //                 <button onClick = {logout}>Logout</button>
// // //             </nav>
// // //             <div className = "p2" style = {{ width: "600px" }}>
// // //                 {students.length === 0 ? (
// // //                     <p>No student records found.</p>
// // //                 ) : (
// // //                     <div className = "mt2 p2 bg70" style = {{ width: "650px" }}>
// // //                         <div className = "fxc jsb">
// // //                             <h3>Student Examination Results</h3>
// // //                             <button onClick = {addRecord} className = "bg50 mb1">
// // //                                 Add Record
// // //                             </button>
// // //             </div>
// // //             <div
// // //                 className = "fx p1 b1 br2 bg72"
// // //                 style = {{ textAlign: "left", color: "skyblue" }}
// // //             >
// // //                 <span>Section</span>
// // //                 <span>ID</span>
// // //                 <span className = "sp15">Name</span>
// // //                 <span>Marks</span>
// // //                 <span>Actions</span>
// // //             </div>
// // //             {students.map((student) => (
// // //                 <div
// // //                     key = {student.id}
// // //                     className = "fx p1 bg71 mt1"
// // //                     style = {{
// // //                         textAlign: "center",
// // //                         alignItems: "center",
// // //                     }}
// // //                 >
// // //                     <span>{student.section}</span>
// // //                     <span>{student.roll_number}</span>
// // //                     <span>{student.name}</span>
// // //                     <span>{student.marks}</span>
// // //                     <span>
// // //                         <button onClick={() => updatePassword(student.id)} className="bg50 mr1">
// // //                             Update
// // //                         </button>
// // //                         <button onClick={() => deleteRecord(student.id)} className="bg50">
// // //                             Delete
// // //                         </button>
// // //                     </span>
// // //                 </div>
// // //             ))}
// // //         </div>
// // //                 )}
    
// // //         </div>
// // //     </div>
// // //     )
// // // }

// // // signOut: async() =>{
// // //     try{
// // //         const {error} = await supabase.auth.signOut();
// // //         if(error) throw error;
// // //     }
// // // }

// // const[page, setPage] = useState(1);
// // const[hasMore, setHasMore] = useState(true);
// // const[loading, setLoading] = useState(false);
// // const[loadError, setLoadError] = useState(false);
// // const endRef = useRef(null);
// // const loadingRef = useRef(false);

// // useEffect(() => {
// //     const loadMovies = async () => {
// //         loadingRef.current = true;
// //         setLoading(true);
// //         setLoadError(false);

// //         try {
// //             const apiKey = import.meta.env.VITE_TMOB_API_KEY;
// //             if (!apiKey) {
// //                 throw new Error("Missing VITE_TMOB_API_KEY environment variable");
// //             }
// //             const res = await axios.get(

// //                 "https://api.themoviedb.org/3/discover/movie",
// //                 { params: { api_key: apiKey, page } }
// //             );

// //             const newMovies = res.data.results || [];
// //             setMovies((prevMovies) => [...prevMovies, ...newMovies]);
// //             setHasMore(newMovies.length > 0);
// //         } catch (err) {
// //             console.error(err);
// //             setLoadError(true);
// //         }
// //     }
// // }

// useEffect(() => {
//     if (!endRef.current || !hasMore || loading || loadError) return;
//     const observer = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting) {
//             setPage((prevPage) => prevPage + 1);
//         }
//     }, { threshold: 1.0 });

//     observer.observe(endRef.current);
//     return () => observer.disconnect();
// }, [hasMore, loading, loadError]);
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('secure-notes')
    if (saved) return JSON.parse(saved)
    return [{
      id: 1,
      title: 'InfiniteScroll',
      text: 'Used to avoid network congestion so we used that in many apps.',
    }]
  })
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('secure-notes', JSON.stringify(notes))
  }, [notes])

  function addOrUpdateNote(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    if (editingId !== null) {
      setNotes(current => current.map(note =>
        note.id === editingId ? { ...note, text } : note
      ))
      setEditingId(null)
    } else {
      setNotes(current => [{
        id: Date.now(),
        title: 'InfiniteScroll',
        text,
      }, ...current])
    }
    setDraft('')
  }

  function editNote(note) {
    setEditingId(note.id)
    setDraft(note.text)
  }

  function deleteNote(id) {
    setNotes(current => current.filter(note => note.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setDraft('')
    }
  }

  return (
    <main className="app-shell">
      <header className="brand">Logo</header>

      <section className="notes-page">
        <h1>My Secure Notes</h1>

        <form className="note-form" onSubmit={addOrUpdateNote}>
          <label htmlFor="note-text">Write Note</label>
          <textarea
            id="note-text"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            rows="4"
          />
          <button type="submit" className="add-button">
            {editingId !== null ? 'Update Note' : 'Add Note'}
          </button>
        </form>

        <div className="notes-list">
          {notes.map(note => (
            <article className="note-card" key={note.id}>
              <div className="note-copy">
                <h2>{note.title}</h2>
                <p>{note.text}</p>
              </div>
              <div className="note-actions">
                <button type="button" className="edit-button" onClick={() => editNote(note)}>
                  Edit
                </button>
                <button type="button" className="delete-button" onClick={() => deleteNote(note.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
  
export default App
