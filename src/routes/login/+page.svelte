<script lang="ts">
    import { login } from "./remote";


</script>

<form {...login}>
    <input {...login.fields.username.as("text")} data-testid="username">
    <input {...login.fields._password.as("password")} data-testid="password">
    <button>Login</button>
    {#if login.result?.error}
        <p>{login.result.error}</p>
    {/if}
</form>
<a href="/register">Register</a>