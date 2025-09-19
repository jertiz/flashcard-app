import React, {useState} from "react";
import Upload from "./pages/Upload";
import Flashcards from "./pages/Flashcards";

function App() {
    const [file, setFile] = useState<File | null>(null);

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold mb-6">Flashcards Web App</h1>
            <Upload></Upload>
            {file && <Flashcards></Flashcards>}
        </div>
    );
}

export default App;