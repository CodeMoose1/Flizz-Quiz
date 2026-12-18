<script lang="ts">
    import { register } from "./remote";

</script>

<form {...register}>
    <input {...register.fields.username.as("text")} data-testid="username">
    {#each register.fields.username.issues() ?? [] as issue}
        <p>{issue.message}</p>
    {/each}
    <input {...register.fields._password.as("password")} data-testid="password">
    {#each register.fields._password.issues() ?? [] as issue}
        <p>{issue.message}</p>
    {/each}
    <button>Register</button>
</form>
<a href="/login">Login</a>