import { Note, Notu, NotuCache, Space, Tag } from "notu";
import { expect, test } from "vitest";
import { CalendarSpace } from "../../../spaces/calendar/CalendarSpace";
import { CalendarSpaceSetup } from "../../../spaces/calendar/CalendarSpaceSetup";
import { CommonSpace } from "../../../spaces/common/CommonSpace";
import { CommonSpaceSetup } from "../../../spaces/common/CommonSpaceSetup";
import { RecurringData } from "../../../spaces/common/RecurringNoteTagData";
import { ScheduledData } from "../../../spaces/common/ScheduledNoteTagData";
import { generateCelebrationNotes, generateNewEventNote } from "../../../spaces/people/CelebrationEventsProcess";
import { PeopleSpace } from "../../../spaces/people/PeopleSpace";
import { PeopleSpaceSetup } from "../../../spaces/people/PeopleSpaceSetup";
import { TasksSpace } from "../../../spaces/tasks/TasksSpace";
import FakeNotuCacheFetcher from "../../../tests/testhelpers/FakeNotuCache";
import { FakeNotuClient } from "../../../tests/testhelpers/FakeNotuClient";

async function notuSetup(): Promise<Notu> {
    const cacheFetcher = new FakeNotuCacheFetcher();
    cacheFetcher.spacesData = [
        { id: 1, name: 'People', internalName: PeopleSpaceSetup.internalName },
        { id: 2, name: 'Events', internalName: null },
        { id: 3, name: 'Calendar', internalName: CalendarSpaceSetup.internalName },
        { id: 4, name: 'Common', internalName: CommonSpaceSetup.internalName }
    ];
    cacheFetcher.tagsData = [
        { id: 1, spaceId: 1, name: PeopleSpaceSetup.person, links: [] },
        { id: 2, spaceId: 1, name: PeopleSpaceSetup.circle, links: [] },
        { id: 3, spaceId: 1, name: PeopleSpaceSetup.celebration, links: [] },
        { id: 4, spaceId: 3, name: CalendarSpaceSetup.event, links: [] },
        { id: 5, spaceId: 4, name: CommonSpaceSetup.generated, links: [] },
        { id: 6, spaceId: 4, name: CommonSpaceSetup.duration, links: [] },
        { id: 7, spaceId: 4, name: CommonSpaceSetup.scheduled, links: [] },
        { id: 8, spaceId: 4, name: CommonSpaceSetup.recurring, links: [] }
    ];

    const notu = new Notu(
        new FakeNotuClient(),
        new NotuCache(cacheFetcher)
    );
    await notu.cache.populate();
    return notu;
}


test('generateNewEventNote works when person passed in', async () => {
    // Arrange
    const notu = await notuSetup();
    const peopleSpace = new PeopleSpace(notu);
    const commonSpace = new CommonSpace(notu);
    const calendarSpace = new CalendarSpace(notu);

    const christmas = new Note('', new Tag('Christmas')).in(peopleSpace.space);
    christmas.id = 10;
    christmas.ownTag.id = 10;
    christmas.addTag(peopleSpace.celebration);
    christmas.clean().ownTag.clean();

    const bobby = new Note('', new Tag('Bobby')).in(peopleSpace.space);
    bobby.id = 11;
    bobby.ownTag.id = 11;
    bobby.addTag(peopleSpace.person);
    bobby.clean().ownTag.clean();

    // Act
    const newEventNote = generateNewEventNote(
        new Date(2026, 11, 3, 12),
        christmas,
        bobby,
        notu.getSpace(2),
        calendarSpace,
        commonSpace,
        peopleSpace
    );

    // Assert
    expect(newEventNote.text).toBe('Christmas for Bobby');
    expect(newEventNote.space.id).toBe(2);
    expect(newEventNote.getTag(commonSpace.generated)).toBeTruthy();
    expect(newEventNote.getTag(calendarSpace.event)).toBeTruthy();
    const scheduled = newEventNote.getTagData(commonSpace.scheduled, ScheduledData);
    expect(scheduled.includeTime).toBeTruthy();
    expect(scheduled.start.getTime()).toBe(new Date(2026, 11, 3, 12).getTime());
    expect(newEventNote.getTag(commonSpace.duration)).toBeFalsy();
    expect(newEventNote.getTag(christmas.ownTag)).toBeTruthy();
    expect(newEventNote.getTag(bobby.ownTag)).toBeTruthy();
});


test('generateNewEventNote works when person not passed in', async () => {
    // Arrange
    const notu = await notuSetup();
    const peopleSpace = new PeopleSpace(notu);
    const commonSpace = new CommonSpace(notu);
    const calendarSpace = new CalendarSpace(notu);

    const christmas = new Note('', new Tag('Christmas')).in(peopleSpace.space);
    christmas.id = 10;
    christmas.ownTag.id = 10;
    christmas.addTag(peopleSpace.celebration);
    christmas.clean().ownTag.clean();

    // Act
    const newEventNote = generateNewEventNote(
        new Date(2026, 11, 3, 12),
        christmas,
        null,
        notu.getSpace(2),
        calendarSpace,
        commonSpace,
        peopleSpace
    );

    // Assert
    expect(newEventNote.text).toBe('Christmas');
    expect(newEventNote.space.id).toBe(2);
    expect(newEventNote.getTag(commonSpace.generated)).toBeTruthy();
    expect(newEventNote.getTag(calendarSpace.event)).toBeTruthy();
    const scheduled = newEventNote.getTagData(commonSpace.scheduled, ScheduledData);
    expect(scheduled.includeTime).toBeTruthy();
    expect(scheduled.start.getTime()).toBe(new Date(2026, 11, 3, 12).getTime());
    expect(newEventNote.getTag(commonSpace.duration)).toBeFalsy();
    expect(newEventNote.getTag(christmas.ownTag)).toBeTruthy();
});


test('generateCelebrationNotes works for recurring events with no people on them', async () => {
    // Arrange
    const notu = await notuSetup();
    const peopleSpace = new PeopleSpace(notu);
    const commonSpace = new CommonSpace(notu);
    const calendarSpace = new CalendarSpace(notu);
    const outputSpace = notu.getSpace(2);

    const christmas = new Note('', new Tag('Christmas')).in(peopleSpace.space);
    christmas.id = 10;
    christmas.ownTag.id = 10;
    christmas.addTag(peopleSpace.celebration);
    const recurrence = RecurringData.addTag(christmas, commonSpace);
    recurrence.monthsOfYear = [12];
    recurrence.daysOfMonth = [25];
    recurrence.timeOfDay = new Date(2026,1,1, 12);
    recurrence.daysLookahead = 365;
    christmas.clean().ownTag.clean();

    const bobby = new Note('', new Tag('Bobby')).in(peopleSpace.space);
    bobby.id = 11;
    bobby.ownTag.id = 11;
    bobby.addTag(peopleSpace.person);
    bobby.clean().ownTag.clean();

    const context = {
        get peopleSpace(): PeopleSpace { return peopleSpace },
        get commonSpace(): CommonSpace { return commonSpace },
        get calendarSpace(): CalendarSpace { return calendarSpace },
        get tasksSpace(): TasksSpace { return null; },
        getPeopleAndCircles(): Promise<Array<Note>> {
            return Promise.resolve([bobby]);
        },
        getCelebrations(): Promise<Array<Note>> {
            return Promise.resolve([christmas]);
        },
        getPreviouslyGeneratedEvents(): Promise<Array<Note>> {
            return Promise.resolve([]);
        },
        getPreviouslyGeneratedReminders(): Promise<Array<Note>> {
            return Promise.resolve([]);
        },
        getSpaceToSaveEventsTo(): Space {
            return outputSpace;
        },
        getSpaceToSaveRemindersTo(): Space {
            return outputSpace;
        }
    }

    // Act
    const newNotes = await generateCelebrationNotes(context as any);

    // Assert
    expect(newNotes.length).toBe(1);
    expect(newNotes[0].text).toBe('Christmas');
    expect(newNotes[0].getTag(christmas.ownTag)).toBeTruthy();
    expect(newNotes[0].getTag(bobby.ownTag)).toBeFalsy();
    expect(newNotes[0].getTag(calendarSpace.event)).toBeTruthy();
});