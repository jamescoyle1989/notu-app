import { NoteCalcProcessor } from '@/notecomponents/NoteCalc';
import { NoteChecklistProcessor } from '@/notecomponents/NoteChecklist';
import { NoteChoiceProcessor } from '@/notecomponents/NoteChoice';
import { NoteLinkProcessor } from '@/notecomponents/NoteLink';
import { NoteSecretProcessor } from '@/notecomponents/NoteSecret';
import { CalendarSpaceSetup } from '@/spaces/calendar/CalendarSpaceSetup';
import RecurringEventsProcessNoteTagDataComponentFactory from '@/spaces/calendar/RecurringEventsProcessNoteTagDataComponent';
import AddressNoteTagDataComponentFactory from '@/spaces/common/AddressNoteTagDataComponent';
import CancelledNoteTagDataComponentFactory from '@/spaces/common/CancelledNoteTagDataComponent';
import { CommonSpaceSetup } from '@/spaces/common/CommonSpaceSetup';
import DurationNoteTagDataComponentFactory from '@/spaces/common/DurationNoteTagDataComponent';
import FinishedNoteTagDataComponentFactory from '@/spaces/common/FinishedNoteTagDataComponent';
import RecurringNoteTagDataComponentFactory from '@/spaces/common/RecurringNoteTagDataComponent';
import ScheduledNoteTagDataComponentFactory from '@/spaces/common/ScheduledNoteTagDataComponent';
import StartedNoteTagDataComponentFactory from '@/spaces/common/StartedNoteTagDataComponent';
import { ContentSpaceSetup } from '@/spaces/content/ContentSpaceSetup';
import RatingNoteTagDataComponentFactory from '@/spaces/content/RatingNoteTagDataComponent';
import ExerciseMetricDefNoteTagDataComponentFactory from '@/spaces/fitness/ExerciseMetricDefNoteTagDataComponent';
import ExerciseMetricNoteTagDataComponentFactory from '@/spaces/fitness/ExerciseMetricNoteTagDataComponent';
import ExerciseNoteTagDataComponentFactory from '@/spaces/fitness/ExerciseNoteTagDataComponent';
import { FitnessSpaceSetup } from '@/spaces/fitness/FitnessSpaceSetup';
import GeneratedExerciseNoteTagDataComponentFactory from '@/spaces/fitness/GeneratedExerciseNoteTagDataComponent';
import GenerateWorkoutProcessNoteTagDataComponentFactory from '@/spaces/fitness/GenerateWorkoutProcessNoteTagDataComponent';
import MetricNoteTagDataComponentFactory from '@/spaces/fitness/MetricNoteTagDataComponent';
import WorkoutExerciseNoteTagDataComponentFactory from '@/spaces/fitness/WorkoutExerciseNoteTagDataComponent';
import WorkoutNoteTagDataComponentFactory from '@/spaces/fitness/WorkoutNoteTagDataComponent';
import { FoodSpaceSetup } from '@/spaces/food/FoodSpaceSetup';
import GenerateMealProcessNoteTagDataComponentFactory from '@/spaces/food/GenerateMealProcessNoteTagDataComponent';
import GenerateShoppingListProcessNoteTagDataComponentFactory from '@/spaces/food/GenerateShoppingListProcessNoteTagDataComponent';
import IngredientFilterNoteTagDataComponentFactory from '@/spaces/food/IngredientFilterNoteTagDataComponent';
import MealNoteTagDataComponentFactory from '@/spaces/food/MealNoteTagDataComponent';
import RecipeNoteTagDataComponentFactory from '@/spaces/food/RecipeNoteTagDataComponent';
import AccountNoteTagDataComponentFactory from '@/spaces/money/AccountNoteTagDataComponent';
import BudgetCategoryNoteTagDataComponentFactory from '@/spaces/money/BudgetCategoryNoteTagDataComponent';
import BudgetNoteTagDataComponentFactory from '@/spaces/money/BudgetNoteTagDataComponent';
import CurrencyNoteTagDataComponentFactory from '@/spaces/money/CurrencyNoteTagDataComponent';
import ImportTransactionsProcessNoteTagDataComponentFactory from '@/spaces/money/ImportTransactionsProcessNoteTagDataComponent';
import { MoneySpaceSetup } from '@/spaces/money/MoneySpaceSetup';
import ShowBudgetTransactionsProcessNoteTagDataComponentFactory from '@/spaces/money/ShowBudgetTransactionsProcessNoteTagDataComponent';
import TransactionCategoryNoteTagDataComponentFactory from '@/spaces/money/TransactionCategoryNoteTagDataComponent';
import TransactionNoteTagDataComponentFactory from '@/spaces/money/TransactionNoteTagDataComponent';
import CelebrationEventsProcessNoteTagDataComponentFactory from '@/spaces/people/CelebrationEventsProcessNoteTagDataComponent';
import CelebrationNoteTagDataComponentFactory from '@/spaces/people/CelebrationNoteTagDataComponent';
import CircleNoteTagDataComponentFactory from '@/spaces/people/CircleNoteTagDataComponent';
import { PeopleSpaceSetup } from '@/spaces/people/PeopleSpaceSetup';
import PersonCelebrationNoteTagDataComponentFactory from '@/spaces/people/PersonCelebrationNoteTagDataComponent';
import PersonNoteTagDataComponentFactory from '@/spaces/people/PersonNoteTagDataComponent';
import CompressRoutinesProcessNoteTagDataComponentFactory from '@/spaces/routines/CompressRoutinesProcessNoteTagDataComponent';
import GenerateRoutinesProcessNoteTagDataComponentFactory from '@/spaces/routines/GenerateRoutinesProcessNoteTagDataComponent';
import LinkedRoutineNoteTagDataComponentFactory from '@/spaces/routines/LinkedRoutineNoteTagDataComponent';
import RoutineNoteTagDataComponentFactory from '@/spaces/routines/RoutineNoteTagDataComponent';
import { RoutinesSpaceSetup } from '@/spaces/routines/RoutinesSpaceSetup';
import CloneNoteProcessNoteTagDataComponentFactory from '@/spaces/system/CloneNoteProcessNoteTagDataComponent';
import CreateNoteProcessNoteTagDataComponentFactory from '@/spaces/system/CreateNoteProcessNoteTagDataComponent';
import CustomProcessNoteTagDataComponentFactory from '@/spaces/system/CustomProcessNoteTagDataComponent';
import DeleteDisplayedNotesProcessNoteTagDataComponentFactory from '@/spaces/system/DeleteDisplayedNotesProcessNoteTagDataComponent';
import DeleteNoteProcessNoteTagDataComponentFactory from '@/spaces/system/DeleteNoteProcessNoteTagDataComponent';
import EditNoteProcessNoteTagDataComponentFactory from '@/spaces/system/EditNoteProcessNoteTagDataComponent';
import EnterPasswordProcessNoteTagDataComponentFactory from '@/spaces/system/EnterPasswordProcessNoteTagDataComponent';
import ForgetPasswordProcessNoteTagDataComponentFactory from '@/spaces/system/ForgetPasswordProcessNoteTagDataComponent';
import HideFinishedChecklistItemsProcessNoteTagDataComponentFactory from '@/spaces/system/HideFinishedChecklistItemsProcessNoteTagDataComponent';
import MoveDisplayedNotesProcessNoteTagDataComponentFactory from '@/spaces/system/MoveDisplayedNotesProcessNoteTagDataComponent';
import PageNoteTagDataComponentFactory from '@/spaces/system/PageNoteTagDataComponent';
import PasswordProtectionNoteTagDataComponentFactory from '@/spaces/system/PasswordProtectionNoteTagDataComponent';
import PasswordProtectionRefNoteTagDataComponentFactory from '@/spaces/system/PasswordProtectionRefNoteTagDataComponent';
import ProcessAvailabilityNoteTagDataComponentFactory from '@/spaces/system/ProcessAvailabilityNoteTagDataComponent';
import ProcessNoteTagDataComponentFactory from '@/spaces/system/ProcessNoteTagDataComponent';
import RemoveFinishedChecklistItemsProcessNoteTagDataComponentFactory from '@/spaces/system/RemoveFinishedChecklistItemsProcessNoteTagDataComponent';
import ShowRelatedNotesProcessNoteTagDataComponentFactory from '@/spaces/system/ShowRelatedNotesProcessNoteTagDataComponent';
import ShuffleChoicesProcessNoteTagDataComponentFactory from '@/spaces/system/ShuffleChoicesProcessNoteTagDataComponent';
import { SystemSpaceSetup } from '@/spaces/system/SystemSpaceSetup';
import TextFilterNoteTagDataComponentFactory from '@/spaces/system/TextFilterNoteTagDataComponent';
import UnhideAllChecklistItemsProcessNoteTagDataComponentFactory from '@/spaces/system/UnhideAllChecklistItemsProcessNoteTagDataComponent';
import DeadlineNoteTagDataComponentFactory from '@/spaces/tasks/DeadlineNoteTagDataComponent';
import { TasksSpaceSetup } from '@/spaces/tasks/TasksSpaceSetup';
import { NotuSQLiteCacheFetcher } from '@/sqlite/NotuSQLiteCacheFetcher';
import { NotuSQLiteClient } from '@/sqlite/NotuSQLiteClient';
import { ExpoSQLiteConnection } from '@/sqlite/SQLiteConnection';
import * as SQLite from 'expo-sqlite';
import { Notu, NotuCache } from 'notu';
import { NoteTagDataComponentFactory, NotuRenderTools } from './NotuRenderTools';


let _renderTools: NotuRenderTools = null;
let _connectionFactory: () => Promise<ExpoSQLiteConnection>;


export async function destroyNotu(): Promise<void> {
    (await _connectionFactory()).close();
    _renderTools = null;
    _connectionFactory = null;
}


export async function setupNotu(): Promise<NotuRenderTools> {
    if (_renderTools != null)
        return _renderTools;

    const db = await SQLite.openDatabaseAsync('notu.db', { useNewConnection: true });
    _connectionFactory = async () => Promise.resolve(new ExpoSQLiteConnection(db));

    const notuCache = new NotuCache(
        new NotuSQLiteCacheFetcher(_connectionFactory)
    );

    const notuVal = new Notu(
        new NotuSQLiteClient(_connectionFactory, notuCache),
        notuCache
    );

    await notuVal.setup();
    await notuVal.cache.populate();
    
    await SystemSpaceSetup.setup(notuVal);
    await CommonSpaceSetup.setup(notuVal);
    await PeopleSpaceSetup.setup(notuVal);
    await TasksSpaceSetup.setup(notuVal);
    await CalendarSpaceSetup.setup(notuVal);
    await RoutinesSpaceSetup.setup(notuVal);
    await FitnessSpaceSetup.setup(notuVal);
    await MoneySpaceSetup.setup(notuVal);
    await FoodSpaceSetup.setup(notuVal);
    await ContentSpaceSetup.setup(notuVal);

    const renderToolsVal = new NotuRenderTools(
        notuVal,
        [
            new NoteLinkProcessor(),
            new NoteChecklistProcessor(),
            new NoteChoiceProcessor(),
            new NoteCalcProcessor(),
            new NoteSecretProcessor()
        ],
        getNoteTagComponentFactories(notuCache)
    );
    _renderTools = renderToolsVal;
    return _renderTools;
}


export function getNotu(): NotuRenderTools {
    if (_renderTools == null)
        throw Error('Notu has not yet been loaded, getNotu is invalid before that point.');
    return _renderTools;
}


export function getNoteTagComponentFactories(cache: NotuCache): Array<NoteTagDataComponentFactory> {
    const output = [
        new CloneNoteProcessNoteTagDataComponentFactory(),
        new CreateNoteProcessNoteTagDataComponentFactory(),
        new CustomProcessNoteTagDataComponentFactory(),
        new DeleteDisplayedNotesProcessNoteTagDataComponentFactory(),
        new DeleteNoteProcessNoteTagDataComponentFactory(),
        new EditNoteProcessNoteTagDataComponentFactory(),
        new EnterPasswordProcessNoteTagDataComponentFactory(),
        new ForgetPasswordProcessNoteTagDataComponentFactory(),
        new HideFinishedChecklistItemsProcessNoteTagDataComponentFactory(),
        new MoveDisplayedNotesProcessNoteTagDataComponentFactory(),
        new PageNoteTagDataComponentFactory(),
        new PasswordProtectionNoteTagDataComponentFactory(),
        new PasswordProtectionRefNoteTagDataComponentFactory(),
        new ProcessAvailabilityNoteTagDataComponentFactory(),
        new ProcessNoteTagDataComponentFactory(),
        new RemoveFinishedChecklistItemsProcessNoteTagDataComponentFactory(),
        new ShowRelatedNotesProcessNoteTagDataComponentFactory(),
        new ShuffleChoicesProcessNoteTagDataComponentFactory(),
        new TextFilterNoteTagDataComponentFactory(),
        new UnhideAllChecklistItemsProcessNoteTagDataComponentFactory()
    ];
    if (!!cache.getSpaceByInternalName(CommonSpaceSetup.internalName)) {
        output.push(...[
            new AddressNoteTagDataComponentFactory(),
            new CancelledNoteTagDataComponentFactory(),
            new DurationNoteTagDataComponentFactory(),
            new FinishedNoteTagDataComponentFactory(),
            new RecurringNoteTagDataComponentFactory(),
            new ScheduledNoteTagDataComponentFactory(),
            new StartedNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(CalendarSpaceSetup.internalName)) {
        output.push(new RecurringEventsProcessNoteTagDataComponentFactory());
    }
    if (!!cache.getSpaceByInternalName(ContentSpaceSetup.internalName)) {
        output.push(new RatingNoteTagDataComponentFactory());
    }
    if (!!cache.getSpaceByInternalName(FitnessSpaceSetup.internalName)) {
        output.push(...[
            new ExerciseMetricDefNoteTagDataComponentFactory(),
            new ExerciseMetricNoteTagDataComponentFactory(),
            new ExerciseNoteTagDataComponentFactory(),
            new GeneratedExerciseNoteTagDataComponentFactory(),
            new GenerateWorkoutProcessNoteTagDataComponentFactory(),
            new MetricNoteTagDataComponentFactory(),
            new WorkoutExerciseNoteTagDataComponentFactory(),
            new WorkoutNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(FoodSpaceSetup.internalName)) {
        output.push(...[
            new GenerateMealProcessNoteTagDataComponentFactory(),
            new GenerateShoppingListProcessNoteTagDataComponentFactory(),
            new MealNoteTagDataComponentFactory(),
            new RecipeNoteTagDataComponentFactory(),
            new IngredientFilterNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(MoneySpaceSetup.internalName)) {
        output.push(...[
            new AccountNoteTagDataComponentFactory(),
            new BudgetCategoryNoteTagDataComponentFactory(),
            new BudgetNoteTagDataComponentFactory(),
            new CurrencyNoteTagDataComponentFactory(),
            new ImportTransactionsProcessNoteTagDataComponentFactory(),
            new ShowBudgetTransactionsProcessNoteTagDataComponentFactory(),
            new TransactionNoteTagDataComponentFactory(),
            new TransactionCategoryNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(PeopleSpaceSetup.internalName)) {
        output.push(...[
            new CelebrationEventsProcessNoteTagDataComponentFactory(),
            new CelebrationNoteTagDataComponentFactory(),
            new CircleNoteTagDataComponentFactory(),
            new PersonCelebrationNoteTagDataComponentFactory(),
            new PersonNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(RoutinesSpaceSetup.internalName)) {
        output.push(...[
            new CompressRoutinesProcessNoteTagDataComponentFactory(),
            new GenerateRoutinesProcessNoteTagDataComponentFactory(),
            new LinkedRoutineNoteTagDataComponentFactory(),
            new RoutineNoteTagDataComponentFactory()
        ]);
    }
    if (!!cache.getSpaceByInternalName(TasksSpaceSetup.internalName)) {
        output.push(new DeadlineNoteTagDataComponentFactory());
    }
    return output;
}