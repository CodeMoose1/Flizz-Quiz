<script lang="ts">
    import { getQuizes } from "./remote";

</script>

<h1>FlizzQuiz</h1>

<a href="/user/quizes-of-mine">My Quizes</a>
<a href="/user">User settings</a>
{#each await getQuizes() as quiz}
    <div class="quiz">
        <div class="profile">
            <img src={quiz.user?.avatarUrl} alt="{quiz.user?.username}'s profile picture" width="48" height="48">
            {quiz.user?.username}
        </div>
        <a class="title" href="/play/{quiz.id}">{quiz.name}</a>
        <div class="votes">
            <button>^</button>
            <button>v</button>
        </div>
    </div>
{/each}

<style>

.quiz{
    background-color: chocolate;
    display: flex;
    justify-content: space-between;

    padding: 5px;
    margin: 10px;

    border-width: 10px;
    border-color: black;
    border-radius: 10px;
    border-style: solid;

    color: white;
    text-decoration: none;
}

.profile{
    display: flex;
    flex-direction: column;
    align-items: center;
}

.votes{
    display: flex;
    flex-direction: column;
}

.title{
    background-color: burlywood;
    width: 100%;

    font-size: 3em;
    color: black;
    text-decoration: none;
}
</style>