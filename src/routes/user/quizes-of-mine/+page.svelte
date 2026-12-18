<script lang="ts">
    import { changePublished, createQuiz, getMyQuizes } from "../../remote";


</script>

{#each await getMyQuizes() as quiz}
    {@const publish = changePublished.for(quiz.id)}
    <a href="/user/quizes-of-mine/{quiz.id}">{quiz.name}</a>
    
    <form {...publish}>
        <input {...publish.fields.publish.as("hidden", !quiz.published)}>
        <button>{quiz.published ? "Unpublish": "Publish"}</button>
    </form>
{/each}

<form {...createQuiz}>
    <input {...createQuiz.fields.name.as("text")} placeholder="Quiz name" data-testid="quizname">
    <button>Create Quiz</button>
</form>