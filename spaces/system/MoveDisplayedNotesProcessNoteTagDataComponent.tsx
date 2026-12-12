import { NoteTagDataComponentFactory } from "@/helpers/NotuRenderTools";
import { Note, NoteTag, Notu, Tag } from "notu";
import { ReactNode } from "react";
import { MoveDisplayedNotesProcessData } from "./MoveDisplayedNotesProcessNoteTagData";
import defs from "./SystemSpaceDefs";

export default class MoveDisplayedNotesProcessNoteTagDataComponentFactory implements NoteTagDataComponentFactory {

    getBadgeComponent(noteTag: NoteTag, note: Note, notu: Notu, textColor: string): ReactNode {
        return null;
    }

    getEditorComponent(noteTag: NoteTag, note: Note, notu: Notu, refreshCallback: () => void): ReactNode {
        return null;
    }

    validate(noteTag: NoteTag, note: Note, notu: Notu): Promise<boolean> {
        for (const nt of note.tags) {
            if (
                nt.tag.space.internalName == defs.internalName &&
                nt.tag.name == defs.page
            )
                return Promise.resolve(true);
        }
        throw new Error('Move Displayed Notes expects to be added to a page definition');
    }

    getDataObject(noteTag: NoteTag, note: Note) {
        return new MoveDisplayedNotesProcessData(noteTag);
    }

    isForNoteTag(note: Note, tag: Tag): boolean {
        return tag.space.internalName == defs.internalName &&
            tag.name == defs.moveDisplayedNotesProcess;
    }
}