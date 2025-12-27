import { useState } from "react"
import { useEffect } from "react"
import './Note.css';



function SideList (props) {


    const noteClickHandler = (clickedNote) => {
        props.setActive(clickedNote)
        props.setShown('preview')
    
    }

    return (

        <div id = 'side-list'>
            {props.notes.map ( (note, index) => <li className = {note.id === props.activeNote.id? 'note-item active': 'note-item'} key = {index} onClick= {() => noteClickHandler(note)}> {note.title} </li>)}
        </div>

    )

}

function NoteForm (props) {


    const [entries, setEntries] = useState({ title: '', content: '' })
    const [textBtn, setText] = useState('save')

    useEffect(() => {
        if (props.editForm) {
            setEntries(props.activeNote)
            setText('edit')
        } else {
            setEntries({ title: '', content: '' })
            setText('save')

        }
    }, [props.editForm])



    const saveHandler = () => {

        let notesCopy = [...props.notes]
        let entriesCopy = {...entries}

        //data validation rule 1
        if (!entriesCopy.title || !entriesCopy.content) {
            alert ('No empty fields!')
            return ;
        }

        //data validation rule 2

        const a = entriesCopy.title.trim().length === 0
        const b = entriesCopy.content.trim().length === 0

        if (a || b) {
            alert ('No whitespace!')
            return ;
        }




        entriesCopy.id = new Date();


        if (props.editForm) {

                let n = notesCopy.findIndex( n => n.id === props.activeNote.id)
                notesCopy.splice(n, 1)
                entriesCopy.id = props.activeNote.id
        }


        notesCopy.push(entriesCopy)

        props.setNotes(notesCopy); //next tp local storage; 

        props.setActive(entriesCopy); 
        props.setShown('preview')


    }

    const changeHandler = (event) => {

        let entriesCopy = {...entries}


        if (event.target.name === 'title') {
            entriesCopy.title = event.target.value
        }
        if (event.target.name === 'content') {
            entriesCopy.content = event.target.value

        }
        
        setEntries(entriesCopy)

    }


    return (

        <div id = 'notes-form' >
            <h2>هذه الملاحظة</h2>
            <input 
                id = 'notes-form-input1'
                type='text' 
                name = 'title'
                value = {entries.title}
                onChange={(event) => changeHandler(event)}
                required
                >    
            </input>

            <textarea 
                id = 'notes-form-input2'
                maxLength={761}
                name = 'content'
                value = {entries.content} 
                onChange={(event) => changeHandler(event)}

            >
            </textarea>

            <button id = 'notes-form-button' onClick={saveHandler}>{textBtn}</button>

        </div>


    )



}

function Preview (props) {

    const deleteHandler = () => {
        let notesCopy = [...props.notes]
        let n = notesCopy.findIndex( note => note.id === props.activeNote.id)
        notesCopy.splice(n, 1)

        props.setNotes(notesCopy)
        props.setShown('heading')

    }

    const editHandler = () => {

        props.setShown('editForm')

    }

    return (

            <div id = 'preview'>
                <h2 style = {{width: 431}}> {props.activeNote.title}</h2>
                <p>{props.activeNote.content}</p>



                <div id = 'btns'>
                    <i className="lni lni-file-pencil" onClick={editHandler} style={{marginLeft: 2}}></i>
                    <i className="lni lni-trash-3" onClick = {deleteHandler}></i>
                </div>
      
            
            </div>

    )


}



if (!localStorage["notes"]) {
  localStorage.setItem("notes", "[]")
}

const initialNotes = JSON.parse(localStorage['notes'])



function Note () {
    const [notes, setNotes]  = useState(initialNotes)
    const [activeNote, setActive] = useState("")
    const [shown, setShown] = useState("heading")


    useEffect(() => {

          localStorage.setItem("notes", JSON.stringify(notes ))

    }, [notes])

    return (


        <div id = "container">

            <SideList 
                notes = {notes}   
                activeNote = {activeNote}
                setActive = {setActive} 
                setShown = {setShown}/>

            <button id = 'add-btn' onClick={() => setShown('addForm')}>+</button>

            {
            shown === 'heading'? 

                <h2 style = {{textAlign: 'center', paddingTop: 27}}>{notes.length !== 0 ? 'اختر ملاحظة': "لاتوجد ملاحظات"}</h2>
            :
            shown === "preview"?
                <Preview 
                    activeNote = {activeNote}
                    notes = {notes}
                    setNotes = {setNotes}
                    setShown = {setShown}
                    />
            :
            shown === "addForm" ? 
                <NoteForm 
                    notes = {notes}
                    setNotes = {setNotes} 
                    setActive = {setActive} 
                    setShown = {setShown}
                    />

            :
            shown === "editForm" ?
                
                <NoteForm
                    editForm = {true}
                    activeNote = {activeNote}
                    notes = {notes}
                    setNotes = {setNotes} 
                    setActive = {setActive} 
                    setShown = {setShown}
                    />
            : null
            }

        </div>



    )

}




export default Note; 




