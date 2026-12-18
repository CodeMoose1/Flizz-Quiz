<script lang="ts">
    import { page } from "$app/state";
    import { createQuestion, getQuiz, updateQuestion, removeQuestion, createAlternative, toggleCorrectAlternative, removeAlternative, updateAlternative } from "./remote";

    const id = page.params.id
    const quiz = $derived(await getQuiz(id))
    let edited_question = $state()
    let editing_question = $state(false)

    let edited_alternative = $state()
    let editing_alternative = $state(false)

</script>
    <h1>{quiz.name}</h1>
    <a href="/play/{quiz.id}">Play quiz</a>

    {#each quiz.questions as question, i}
        {@const question_form = updateQuestion.for(question.id)}
        {@const question_delete = removeQuestion.for(question.id)}
        {@const alternative = createAlternative.for(question.id)}
        <div class="question">
            <div class="question_title">
                <h2>{i+1}.</h2>
                {#if !editing_question || edited_question !== question.id}
                    <h2>{question.text}</h2>
                {:else}
                    <form {...question_form}>
                        <input {...question_form.fields.text.as("text")} placeholder="New name">
                        <button>Apply</button>
                    </form>
                {/if}
                <div>
                    <form {...question_delete}>
                        <button>X</button>
                    </form>
                    <button onclick={()=>{edited_question = question.id; editing_question = !editing_question}}>Edit</button>
                </div>
            </div>
        {#each question.alternatives as alternative}
            {const alternative_form = updateAlternative.for(alternative.id)}
            {const toggle_correct = toggleCorrectAlternative.for(alternative.id)}
            {const alternative_delete = removeAlternative.for(alternative.id)}
            <div class="alternative">
                {#if !editing_alternative || edited_alternative !== alternative.id}
                    <h3>{alternative.text}</h3>
                {:else}
                    <form {...alternative_form}>
                        <input {...alternative_form.fields.text.as("text")} placeholder="New text">
                        <button>Apply</button>
                    </form>
                {/if}
                <div>
                    <form {...alternative_delete}>
                        <button>X</button>
                    </form>
                    <form {...toggle_correct}>
                        <input {...toggle_correct.fields.value.as("hidden", !alternative.correct)}>
                        <input {...toggle_correct.fields.id.as("hidden", alternative.id)}>
                        <button>
                            {#if alternative.correct}
                                Set to wrong
                            {:else}
                                Set to correct
                            {/if}
                        </button>
                    </form>
                    <button onclick={()=>{edited_alternative = alternative.id; editing_alternative = !editing_alternative}}>Edit</button>
                    
                </div>
            </div>
        {/each}
        <form {...alternative}>
            <input {...alternative.fields.text.as("text")} placeholder="New alternative">
            <input {...alternative.fields.questionid.as("hidden", question.id)}>
            <button>Add alternative</button>
        </form>
        </div>
    {/each}
    <form {...createQuestion}>
        <input {...createQuestion.fields.text.as("text")} placeholder="New question" data-testid="questionname">
        <input {...createQuestion.fields.quizid.as("hidden", id)}>
        <button>Add Question</button>
    </form>

<style>

.question{
    display: flex;
    flex-direction: column;

    margin: 10px;

    border-width: 10px;
    border-color: black;
    border-radius: 10px;
    border-style: solid;
}
.question_title{
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 5px;

    background-color: chocolate;
}
.alternative{
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: burlywood;

    padding: 5px;

    border-width: 5px;
    border-color: black;
    border-style: outset;
}

</style>