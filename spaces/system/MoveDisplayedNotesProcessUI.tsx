import { NotuSelect } from "@/components/NotuSelect";
import { HideOverlayAction, RefreshAction, ShowOverlayAction, UIAction } from "@/helpers/NoteAction";
import { NotuText } from "@/helpers/NotuStyles";
import { Note, Notu, Space } from "notu";
import { useState } from "react";
import { Button, YStack } from "tamagui";

export function showMoveDialog(
    notesToMove: Array<Note>,
    notu: Notu
): UIAction {

    return new ShowOverlayAction(onUIAction => {

        return (
            <MoveNotesDialog notesToMove={notesToMove}
                             notu={notu}
                             onUIAction={onUIAction} />
        );
    });
}


interface MoveNotesDialogProps {
    notesToMove: Array<Note>,
    notu: Notu,
    onUIAction: (action: UIAction) => void
}


function MoveNotesDialog({
    notesToMove,
    notu,
    onUIAction
}: MoveNotesDialogProps) {
    const [targetSpace, setTargetSpace] = useState<Space>();

    async function submit() {
        for (const note of notesToMove)
            note.space = targetSpace;
        await notu.saveNotes(notesToMove);
        onUIAction(new HideOverlayAction(new RefreshAction()));
    }

    return (
        <YStack marginBlockEnd={20}>
            <NotuText>Destination Space:</NotuText>
            <NotuSelect options={notu.getSpaces().map(x => {return {name: x.name, value: x}})}
                        value={targetSpace}
                        onValueChange={setTargetSpace}
                        placeholderText='Select Space' />

            <Button theme="highlight"
                    marginBlockStart={10}
                    disabled={!targetSpace}
                    onPress={submit}>
                Submit
            </Button>
        </YStack>
    );
}