import { Metadata } from "next";
import UpdateNoteForm from "./update-note-form";

export const metadata: Metadata = {
    title: "Update Note"
};

const UpdateNote = () => {
    return (
        <>
            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <div className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                    <UpdateNoteForm />
                </div>
            </div>
        </>
    )
}

export default UpdateNote;