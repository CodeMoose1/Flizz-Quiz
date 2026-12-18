<script lang="ts">
    import { page } from "$app/state";
    import { Answer, playQuiz } from "./remote";
    const id = page.params.id
    const quiz = await playQuiz(id)
    let answered = $state(false)
    let picked: Number|null = $state(null)
    let index = $state(0)

    let n_correct = $state(0)

    const colors = {green: "#00ff00", red: "#ff0000"}
</script>

<h1>{quiz?.name}</h1>
{#if index === quiz?.questions.length}
    <h2>Quiz completed!</h2>
    <h3>Score: {n_correct}/{quiz?.questions.length}</h3>
    <a href="/">Quiz list</a>
{:else}
    <h2>{quiz?.questions[index].text}</h2>
    <div class="alts">
        {#each quiz?.questions[index].alternatives as alternative, i}
            {#if answered}
                <div class="alt" style="background-color: {alternative.correct ? colors.green: colors.red}; {picked===i?"border-style: solid;":""}">
                    {alternative.text}
                    {alternative.correct?"R":"X"}
                </div>
            {:else}
                <button onclick={()=>{
                    answered = true; 
                    picked=i;
                    if (alternative.correct) n_correct++;
                    }}>{alternative.text}</button>
            {/if}
        {/each}
    </div>
    {#if answered}
        <button onclick={()=>{index++; answered=false}}>Next</button>
    {/if}
{/if}
<style>

.alts{
    display: grid;
    grid-template-columns: 50% 50%;
}
.alt{
    border-width: 10px;
    margin: 10px;
    padding: 5px;
}

</style>