import { dateToText } from "@/helpers/RenderHelpers";
import { last, orderBy, shuffle } from "es-toolkit";
import { Note, NoteTag, Notu, Space, Tag } from "notu";
import { CommonSpace } from "../common/CommonSpace";
import { FinishedData } from "../common/FinishedNoteTagData";
import { ExerciseMetricDefData } from "./ExerciseMetricDefNoteTagData";
import { ExerciseMetricData } from "./ExerciseMetricNoteTagData";
import { FitnessSpace } from "./FitnessSpace";
import { GeneratedExerciseData } from "./GeneratedExerciseNoteTagData";
import { GenerateWorkoutProcessData } from "./GenerateWorkoutProcessNoteTagData";
import { ExerciseDifficulties, WorkoutExerciseData } from "./WorkoutExerciseNoteTagData";


/** A workspace of helpful methods for the process to use */
export class GenerateWorkoutProcessContext {
    private _notu: Notu;

    private _fitness: FitnessSpace;
    get fitnessSpace(): FitnessSpace { return this._fitness; }

    private _common: CommonSpace;
    get commonSpace(): CommonSpace { return this._common; }

    constructor(processData: GenerateWorkoutProcessData, notu: Notu) {
        this._notu = notu;
        this._fitness = new FitnessSpace(notu);
        this._common = new CommonSpace(notu);
        this._processData = processData;
    }

    /** Returns all notetags of the given note whos tags link to the Exercise tag */
    getWorkoutExerciseNTs(workout: Note): Array<NoteTag> {
        return workout.tags.filter(x => x.tag.linksTo(this._fitness.exercise));
    }

    /** Gets all of the exercise definitions which are linked to the given workout note */
    async getWorkoutExerciseDefNotes(workout: Note): Promise<Array<Note>> {
        const nts = this.getWorkoutExerciseNTs(workout);
        if (nts.length == 0)
            return Promise.resolve([]);
        return await this._notu.getNotes(`
            n.id IN (${nts.map(x => x.tag.id).join(',')})
        `);
    }

    /** Gets all exercises which have been generated for the given workout */
    async getPreviousExercises(workout: Note): Promise<Array<Note>> {
        return await this._notu.getNotes(`
            _#[${this._fitness.exercise.getFullName()}] AND
            #[${this._common.generated.getFullName()}] AND
            #[${workout.ownTag.getFullName()}]
            ORDER BY #[${this._common.finished.getFullName()}]{.date}
        `);
    }

    /** Gets which space the process is configured to save generated exercises to */
    getSpaceToSaveExercisesTo(): Space {
        const spaceId = this._processData.saveExercisesToSpaceId;
        return this._notu.getSpace(spaceId);
    }
    private _processData: GenerateWorkoutProcessData;

    /** Given a set of previously done exercises in date ascending order, this will find any which were failed that haven't since been succeeded */
    getPreviousExerciseFailures(previousExercises: Array<ExerciseInfo>): Array<ExerciseInfo> {
        const previousFailures = [];
        for (let i = 0; i < previousExercises.length; i++) {
            const previous1 = previousExercises[i];
            if (!previous1.isFailure)
                continue;
            let isFailureOverturned = false;
            for (let j = i + 1; j < previousExercises.length; j++) {
                const previous2 = previousExercises[j];
                if (!previous2.isFailure && (previous2.areMetricsGreaterAndEqualThan(previous1) || previous2.areMetricsTheSame(previous1))) {
                    isFailureOverturned = true;
                    break;
                }
            }
            if (!isFailureOverturned)
                previousFailures.push(previous1);
        }
        return previousFailures;
    }

    /** Given a set of allowed metric values, will return a new ExerciseInfo object with everything scaled down to the minimum */
    generateFirstExercise(metricAllowedValues: Map<Tag, Array<number>>): ExerciseInfo {
        const output = new ExerciseInfo();
        output.difficulty = 1;
        for (const [tag, allowedValues] of metricAllowedValues)
            output.metricValues.set(tag, allowedValues[0]);
        return output;
    }

    /** Given a previous exercise + a set of allowed values for each metric, this will iterate through lowering different metrics by one to generate new, easier exercise options for next time */
    generateLowerDifficultyExercises(
        previousExercise: ExerciseInfo,
        metricAllowedValues: Map<Tag, Array<number>>
    ): Array<ExerciseInfo> {
        const output = new Array<ExerciseInfo>();
        const metricTags = shuffle([...metricAllowedValues.keys()]);
        for (const tag of metricTags) {
            const newNote = this.generateExerciseVariation(
                previousExercise,
                metricAllowedValues,
                null,
                tag
            );
            if (!!newNote)
                output.push(newNote);
        }
        return output;
    }

    /** Given a previous exercise + a set of allowed values for each metric, this will iterate through raising different metrics by one to generate new, harder exercise options for next time */
    generateHigherDifficultyExercises(
        previousExercise: ExerciseInfo,
        metricAllowedValues: Map<Tag, Array<number>>
    ): Array<ExerciseInfo> {
        const output = new Array<ExerciseInfo>();
        const metricTags = shuffle([...metricAllowedValues.keys()]);
        for (const tag of metricTags) {
            const newNote = this.generateExerciseVariation(
                previousExercise,
                metricAllowedValues,
                tag,
                null
            );
            if (!!newNote)
                output.push(newNote);
        }
        return output;
    }

    
    /** Given a previous exercise + a set of allowed values for each metric, this will iterate through raising + lowering different pairs of metrics by one to generate new exercise options which should be roughly the same difficulty for next time */
    generateSimilarDifficultyExercises(
        previousExercise: ExerciseInfo,
        metricAllowedValues: Map<Tag, Array<number>>
    ): Array<ExerciseInfo> {
        const output = new Array<ExerciseInfo>();
        output.push(this.generateExerciseVariation(
            previousExercise,
            metricAllowedValues,
            null,
            null
        ));

        const metricTags = shuffle([...metricAllowedValues.keys()]);

        for (const highTag of metricTags) {
            for (const lowTag of metricTags) {
                if (highTag.id == lowTag.id)
                    continue;
                const newNote = this.generateExerciseVariation(
                    previousExercise,
                    metricAllowedValues,
                    highTag,
                    lowTag
                );
                if (!!newNote)
                    output.push(newNote);
            }
        }
        return output;
    }


    generateFailedExercises(failedExercises: Array<ExerciseInfo>): Array<ExerciseInfo> {
        return failedExercises.map(x => {
            var newExercise = x.clone();

            return newExercise;
        });
    }


    private generateExerciseVariation(
        previousExercise: ExerciseInfo,
        metricAllowedValues: Map<Tag, Array<number>>,
        metricToIncrease: Tag | null,
        metricToDecrease: Tag | null
    ): ExerciseInfo | null {
        const output = previousExercise.clone();
        output.metricValues.clear();
        if (!!metricToIncrease)
            output.difficulty++;
        if (!!metricToDecrease)
            output.difficulty--;

        for (const [tag, allowedValues] of metricAllowedValues) {
            const previousMetricValue = previousExercise.metricValues.get(tag) ?? allowedValues[0];
            let bestDistance = Number.MAX_SAFE_INTEGER;
            let bestAllowedValueIndex = 0;
            for (let i = 0; i < allowedValues.length; i++) {
                const distance = Math.abs(allowedValues[i] - previousMetricValue);
                if (distance < bestDistance) {
                    bestDistance = distance;
                    bestAllowedValueIndex = i;
                }
            }

            if (tag === metricToIncrease) {
                if (bestAllowedValueIndex + 1 >= allowedValues.length)
                    return null;
                output.metricValues.set(tag, allowedValues[bestAllowedValueIndex + 1]);
            }
            else if (tag === metricToDecrease) {
                if (bestAllowedValueIndex - 1 < 0)
                    return null;
                output.metricValues.set(tag, allowedValues[bestAllowedValueIndex - 1]);
            }
            else
                output.metricValues.set(tag, allowedValues[bestAllowedValueIndex]);
        }

        const commentParts = [];
        if (!!metricToIncrease)
            commentParts.push(`${metricToIncrease.name} ${isArrayDescending(metricAllowedValues.get(metricToIncrease)) ? '⬇' : '⬆'}`);
        if (!!metricToDecrease)
            commentParts.push(`${metricToDecrease.name} ${isArrayDescending(metricAllowedValues.get(metricToDecrease)) ? '⬆' : '⬇'}`);
        if (!metricToIncrease && !metricToDecrease) {
            output.isRepeat = true;
            commentParts.push('Repeat');
        }
        output.comment = commentParts.join(', ') + ` from ${dateToText(previousExercise.date)} (${GeneratedExerciseData.valueToDescription(previousExercise.difficulty)})`;
        return output;
    }


    noteToExerciseInfo(note: Note): ExerciseInfo {
        const output = new ExerciseInfo();
        for (const metric of this._fitness.getMetrics(note))
            output.metricValues.set(metric.tag, note.getTagData(metric.tag, ExerciseMetricData).value);
        output.difficulty = GeneratedExerciseData.new(note.tags.find(x => x.tag.linksTo(this._fitness.exercise))).difficulty;
        output.date = note.getTagData(this._common.finished, FinishedData).date;
        return output;
    }
}


export async function generateWorkout(
    workout: Note,
    context: GenerateWorkoutProcessContext
): Promise<Map<Tag, Array<ExerciseInfo>>> {

    const spaceToSaveExercisesTo = context.getSpaceToSaveExercisesTo();
    if (!spaceToSaveExercisesTo) {
        throw new Error(`Check your Generate Workout Process configuration. It appears to be pointing to a non-existent space.`);
    }

    // Get the exercise definitions which this workout contains
    const exerciseNTs = context.getWorkoutExerciseNTs(workout);
    const exerciseDefs = await context.getWorkoutExerciseDefNotes(workout);
    // Fetch all exercises which have been generated for them within the context of this workout
    const allPreviousExercises = await context.getPreviousExercises(workout);

    const output = new Map<Tag, Array<ExerciseInfo>>();

    for (const nt of exerciseNTs) {
        const workoutExerciseData = new WorkoutExerciseData(nt);
        const exerciseDef = exerciseDefs.find(x => x.id == nt.tag.id);
        const previousExercises = allPreviousExercises.filter(n => n.getTag(nt.tag));
        if (previousExercises.find(n => !n.getTag(context.commonSpace.finished)))
            continue;

        output.set(nt.tag, generateNextExerciseOptions(
            exerciseDef,
            workoutExerciseData,
            previousExercises.map(n => context.noteToExerciseInfo(n)),
            context
        ));
    }

    for (const [tag, exerciseInfos] of output) {
        for (const exerciseInfo of exerciseInfos)
            exerciseInfo.note.addTag(workout.ownTag);
    }

    return output;
}


export function generateNextExerciseOptions(
    exerciseDef: Note,
    workoutExerciseData: WorkoutExerciseData,
    previousExercises: Array<ExerciseInfo>,
    context: GenerateWorkoutProcessContext
): Array<ExerciseInfo> {

    // Build up a map of each metric along with what values it allows
    const metrics = context.fitnessSpace.getMetrics(exerciseDef);
    const metricAllowedValues = new Map<Tag, Array<number>>();
    for (const metric of metrics) {
        metricAllowedValues.set(
            metric.tag,
            ExerciseMetricDefData.new(metric).getAllowedValues()
        );
    }
    const previousFailures = context.getPreviousExerciseFailures(previousExercises);

    let output = new Array<ExerciseInfo>();

    if (previousExercises.length == 0)
        output.push(context.generateFirstExercise(metricAllowedValues));
    
    //Generate newer exercises based off older exercises first, moving forward to newer ones
    for (let i = Math.max(0, previousExercises.length - 4); i < previousExercises.length; i++) {
        const previousExercise = previousExercises[i];

        if (previousExercise.difficulty < workoutExerciseData.targetDifficulty)
            output.push(...context.generateHigherDifficultyExercises(previousExercise, metricAllowedValues));

        else if (previousExercise.difficulty == workoutExerciseData.targetDifficulty)
            output.push(...context.generateSimilarDifficultyExercises(previousExercise, metricAllowedValues));

        else if (previousExercise.difficulty > workoutExerciseData.targetDifficulty)
            output.push(...context.generateLowerDifficultyExercises(previousExercise, metricAllowedValues));

        if (workoutExerciseData.targetDifficulty == ExerciseDifficulties.hard)
            output.push(...context.generateFailedExercises(previousFailures));
    }

    // First round of filtering
    output = output.filter((newExercise, index) => {
        // Don't allow the same suggestion to be added multiple times
        // If we have the same exercise suggested twice, remove the first occurrence of it
        // It makes more sense to keep the ones based off newer exercises, since those are fresher in our minds
        for (let oi = index + 1; oi < output.length; oi++) {
            const otherNewExercise = output[oi];
            if (newExercise.areMetricsTheSame(otherNewExercise))
                return false;
        }

        // Don't attempt any exercises which is going to be even more challenging than something which was previously failed
        for (const previousFailure of previousFailures) {
            if (newExercise.areMetricsGreaterAndEqualThan(previousFailure))
                return false;
        }
        return true;
    });

    // Identify which of our new exercises are repeats of what's been done before
    for (const exercise of output) {
        for (let i = previousExercises.length - 1; i >= 0; i--) {
            const previousExercise = previousExercises[i];
            if (previousExercise.areMetricsTheSame(exercise)) {
                exercise.previouslyDone = previousExercise;
                if (!exercise.isRepeat) {
                    if (!!exercise.comment)
                        exercise.comment += '\r\n';
                    exercise.comment += `Previously ${GeneratedExerciseData.valueToDescription(previousExercise.difficulty)} on ${dateToText(previousExercise.date)}`;
                }
                exercise.isRepeat = true;
                break;
            }
        }
    }

    // Second round of filtering. If we have 2 suggestions where one is unambiguously harder than the other, remove the harder one. We want gradual increases in difficulty
    // This rule needs to only be applied for exercises which aren't repeats of what's been done before. Otherwise we'll never actually grow at all
    output = output.filter((newExercise, index) => {
        for (let oi = 0; oi < output.length; oi++) {
            if (oi == index)
                continue;
            const otherNewExercise = output[oi];

            if (!newExercise.isRepeat && !otherNewExercise.isRepeat && newExercise.areMetricsGreaterAndEqualThan(otherNewExercise))
                return false;
        }
        return true;
    });

    // Add note information to each of the generated exercises
    for (const exercise of output) {
        exercise.note = exerciseDef.duplicateAsNew();
        exercise.note.removeOwnTag();
        exercise.note.removeTag(context.fitnessSpace.exercise);
        const exerciseNTs = exercise.note.tags.filter(nt => !!nt.tag.linksTo(context.fitnessSpace.exercise));
        for (const nt of exerciseNTs)
            exercise.note.removeTag(nt.tag);
        GeneratedExerciseData.addTag(exercise.note, exerciseDef.ownTag).difficulty = exercise.difficulty;
        for (const metric of context.fitnessSpace.getMetrics(exercise.note))
            exercise.note.removeTag(metric.tag);
        for (const [tag, value] of exercise.metricValues)
            ExerciseMetricData.addTag(exercise.note, tag).value = value;
        exercise.note.addTag(context.commonSpace.generated);
        exercise.note.text += `\r\n\r\n${exercise.comment}`;
    }

    output = orderBy(output, [x => x.isRepeat], ['asc']);

    return output;
}


function isArrayDescending(values: Array<number>): boolean {
    if (values.length < 2)
        return false;
    if (values[0] > last(values))
        return true;
    return false;
}


export class ExerciseInfo {
    metricValues = new Map<Tag, number>();
    comment: string = '';
    difficulty: number;
    date: Date = null;
    previouslyDone: ExerciseInfo = null;
    isRepeat: boolean = false;
    note: Note = null;

    get isFailure(): boolean { return this.difficulty > 5.5; }

    clone(): ExerciseInfo {
        const output = new ExerciseInfo();
        this.metricValues.forEach((value, key) => {
            output.metricValues.set(key, value);
        });
        output.comment = this.comment;
        output.difficulty = this.difficulty;
        output.date = this.date;
        return output;
    }

    areMetricsTheSame(other: ExerciseInfo): boolean {
        if (other.metricValues.size != this.metricValues.size)
            return false;
        for (const [metricTag, previousValue] of other.metricValues) {
            const newValue = this.metricValues.get(metricTag);
            if (Math.abs(previousValue - newValue) > Number.EPSILON)
                return false;
        }
        return true;
    }

    areMetricsGreaterAndEqualThan(other: ExerciseInfo): boolean {
        if (other.metricValues.size != this.metricValues.size)
            return false;
        let atLeastOneGreater = false;
        for (const [metricTag, previousValue] of other.metricValues) {
            const newValue = this.metricValues.get(metricTag);
            if (Math.abs(previousValue - newValue) > Number.EPSILON) {
                if (newValue > previousValue)
                    atLeastOneGreater = true;
                else
                    return false;
            }
        }
        return atLeastOneGreater;
    }

    areMetricsLesserAndEqualThan(other: ExerciseInfo): boolean {
        if (other.metricValues.size != this.metricValues.size)
            return false;
        let atLeastOneLesser = false;
        for (const [metricTag, previousValue] of other.metricValues) {
            const newValue = this.metricValues.get(metricTag);
            if (Math.abs(previousValue - newValue) > Number.EPSILON) {
                if (newValue < previousValue)
                    atLeastOneLesser = true;
                else
                    return false;
            }
        }
        return atLeastOneLesser;
    }
}